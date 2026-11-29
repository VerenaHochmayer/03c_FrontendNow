<script setup lang="ts">
// Hallenplan: Grundriss nach dem Entwurf docs/schritt4/raumplan-entwurf.png.
// Jeder Raum führt zur Übersicht seiner Vorträge (/hallenplan/[id]),
// siehe docs/schritt4/01-hallenplan-adr.md
const { rooms: allRooms } = useConferenceData()

// Reihenfolge der Räume von links nach rechts wie im Entwurf
const ROOM_ORDER = ['room-a', 'room-b', 'main-hall', 'room-c']

// Raumnamen kommen aus den Daten, nur die Anordnung ist hier festgelegt
const rooms = computed(() =>
  ROOM_ORDER
    .map(id => allRooms.value.find(room => room.id === id))
    .filter(room => room !== undefined),
)
</script>

<template>
  <section aria-label="Hallenplan: Raum öffnen" class="font-heading">
    <!-- Eingang über Saal A, wie im Entwurf. Spaltenbreiten im Verhältnis des Entwurfs -->
    <div class="grid grid-cols-[4fr_3fr_5fr_3fr]">
      <p class="pb-1 text-center text-sm text-link">
        Eingang <span aria-hidden="true">▼</span>
      </p>
    </div>

    <!-- Wände: dunkler Hintergrund scheint durch die Lücken (gap) zwischen den Flächen -->
    <div class="grid grid-cols-[4fr_3fr_5fr_3fr] gap-1 bg-primary p-1">
      <div class="col-span-full bg-surface py-6 text-center">Foyer</div>
      <NuxtLink
        v-for="room in rooms"
        :key="room.id"
        :to="`/hallenplan/${room.id}`"
        class="block bg-surface-raised px-2 py-8 text-center text-sm text-primary no-underline hover:bg-accent-primary hover:text-on-accent sm:text-base"
      >
        {{ room.name }}
      </NuxtLink>
    </div>
  </section>
</template>
