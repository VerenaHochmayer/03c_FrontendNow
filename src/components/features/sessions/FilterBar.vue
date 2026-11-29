<script setup lang="ts">
import type { FilterKey, SessionFilters } from '~/composables/useSessionFilter'

defineProps<{ filters: SessionFilters, activeCount: number }>()
const emit = defineEmits<{
  update: [key: FilterKey, value: string | undefined]
  reset: []
}>()

const { filterOptions, formatDay } = useConferenceData()

// Reihenfolge der Filter in der Leiste: vom Groben (Tag) zum Feinen (Speaker)
const fields = computed(() => {
  const options = filterOptions.value
  return [
    { key: 'day', label: 'Tag', options: options.days.map(day => ({ value: day, label: formatDay(day) })) },
    { key: 'room', label: 'Raum', options: options.rooms.map(room => ({ value: room.id, label: room.name })) },
    { key: 'track', label: 'Track', options: options.tracks.map(track => ({ value: track.id, label: track.name })) },
    { key: 'level', label: 'Level', options: options.levels.map(level => ({ value: level, label: level })) },
    { key: 'speaker', label: 'Speaker', options: options.speakers.map(speaker => ({ value: speaker.id, label: speaker.name })) },
  ] satisfies { key: FilterKey, label: string, options: { value: string, label: string }[] }[]
})

// Auswahl in Viertelstunden-Schritten: step wird bei <input type="time"> in Sekunden angegeben.
// min="00:00" im Template legt den Startpunkt der Schritte fest, sonst rechnet der Browser
// die Schritte ab dem aktuellen Wert (nach „Jetzt“ z. B. :07, :22, :37, :52 statt :00, :15, :30, :45)
const QUARTER_HOUR_IN_SECONDS = 900
// Uhrzeit und Datum zweistellig mit führender Null (09:05, 2026-09-05)
const TWO_DIGITS = 2
const atId = useId()

// „Jetzt“: aktuelle lokale Uhrzeit setzen, den Tag nur an einem Konferenztag
function setNow() {
  const now = new Date()
  const pad = (value: number) => String(value).padStart(TWO_DIGITS, '0')
  const today = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`
  emit('update', 'at', `${pad(now.getHours())}:${pad(now.getMinutes())}`)
  if (filterOptions.value.days.includes(today)) emit('update', 'day', today)
}
</script>

<template>
  <section aria-label="Programm filtern">
    <div class="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-7">
      <template v-for="field in fields" :key="field.key">
        <BaseSelect
          :label="field.label"
          :options="field.options"
          :model-value="filters[field.key]"
          @update:model-value="emit('update', field.key, $event)"
        />
        <!-- direkt nach „Tag“: freie Uhrzeit für den Filter „läuft um“.
             Doppelte Breite am Handy und Desktop, damit die Uhrzeit neben „Jetzt“ nicht abgeschnitten wird -->
        <div v-if="field.key === 'day'" class="col-span-2 flex flex-col gap-1 md:col-span-1 lg:col-span-2">
          <label :for="atId" class="text-sm text-muted">Läuft um</label>
          <div class="flex gap-2">
            <input
              :id="atId"
              type="time"
              :step="QUARTER_HOUR_IN_SECONDS"
              min="00:00"
              :value="filters.at ?? ''"
              class="min-w-0 flex-1 rounded border border-border-strong bg-surface-raised px-2 py-2 text-sm text-primary"
              @change="emit('update', 'at', ($event.target as HTMLInputElement).value)"
            >
            <BaseButton variant="secondary" @click="setNow">Jetzt</BaseButton>
          </div>
        </div>
      </template>
    </div>
    <BaseButton
      v-if="activeCount > 0"
      variant="secondary"
      class="mt-3"
      @click="emit('reset')"
    >
      Filter zurücksetzen ({{ activeCount }})
    </BaseButton>
  </section>
</template>
