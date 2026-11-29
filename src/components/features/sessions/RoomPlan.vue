<script setup lang="ts">
import { isRunningAt, type FilterKey } from '~/composables/useSessionFilter'

const props = defineProps<{
  selectedRoom: string | undefined
  day: string | undefined
  at: string | undefined
}>()
const emit = defineEmits<{ update: [key: FilterKey, value: string | undefined] }>()

const { filterOptions, sessions } = useConferenceData()

// Raum-ID → Session, die am gewählten Tag zur gewählten Uhrzeit läuft.
// Nutzt alle Sessions, nicht die gefilterten: Der Raum-Filter soll die anderen Räume nicht leeren.
const runningByRoom = computed(() => {
  const { day, at } = props
  if (!day || !at) return undefined
  return new Map(
    sessions.value
      .filter(session => session.day === day && isRunningAt(session, at))
      .map(session => [session.roomId, session]),
  )
})

// Reihenfolge der Räume von links nach rechts wie im Entwurf (docs/schritt4/raumplan-entwurf.png)
const ROOM_ORDER = ['room-a', 'room-b', 'main-hall', 'room-c']

// Raumnamen kommen aus den Daten, nur die Anordnung ist hier festgelegt
const rooms = computed(() =>
  ROOM_ORDER
    .map(id => filterOptions.value.rooms.find(room => room.id === id))
    .filter(room => room !== undefined),
)

// Zweiter Klick auf den gewählten Raum hebt die Auswahl auf
function toggleRoom(roomId: string) {
  emit('update', 'room', roomId === props.selectedRoom ? undefined : roomId)
}
</script>

<template>
  <section aria-label="Raumplan: Raum auswählen" class="font-heading">
    <!-- Eingang über Saal A, wie im Entwurf. Spaltenbreiten im Verhältnis des Entwurfs -->
    <div class="grid grid-cols-[4fr_3fr_5fr_3fr]">
      <p class="pb-1 text-center text-sm text-link">
        Eingang <span aria-hidden="true">▼</span>
      </p>
    </div>

    <!-- Wände: dunkler Hintergrund scheint durch die Lücken (gap) zwischen den Flächen -->
    <div class="grid grid-cols-[4fr_3fr_5fr_3fr] gap-1 bg-primary p-1">
      <div class="col-span-full bg-surface py-6 text-center">Foyer</div>
      <button
        v-for="room in rooms"
        :key="room.id"
        type="button"
        class="px-2 py-8 text-center text-sm sm:text-base"
        :class="room.id === selectedRoom
          ? 'bg-accent-primary text-on-accent'
          : 'bg-surface-raised text-primary'"
        :aria-pressed="room.id === selectedRoom"
        @click="toggleRoom(room.id)"
      >
        <span class="block">{{ room.name }}</span>
        <span v-if="runningByRoom" class="mt-1 block font-body text-xs">
          {{ runningByRoom.get(room.id)?.title ?? 'frei' }}
        </span>
      </button>
    </div>
  </section>
</template>
