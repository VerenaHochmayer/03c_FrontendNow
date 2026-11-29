<script setup lang="ts">
import type { Room } from '~/types/conference'

const props = defineProps<{ room: Room }>()
const { getSessionsByRoom, formatDay } = useConferenceData()

// Vorträge nach Tag gruppiert wie im Speaker-Profil, da SessionsCard nur Uhrzeit und Raum zeigt
const talksByDay = computed(() => {
  const talks = getSessionsByRoom(props.room.id)
  const days = [...new Set(talks.map(session => session.day))]
  return days.map(day => ({
    day,
    sessions: talks.filter(session => session.day === day),
  }))
})
</script>

<template>
  <article>
    <NuxtLink to="/hallenplan" class="font-heading text-sm">← Hallenplan</NuxtLink>

    <h1 class="mt-4 text-2xl">{{ room.name }}</h1>
    <p class="mt-1 text-muted">{{ room.capacity }} Plätze</p>

    <h2 class="mt-8 text-lg">Vorträge</h2>
    <p v-if="talksByDay.length === 0" class="mt-4">In diesem Raum finden keine Vorträge statt.</p>
    <section v-for="{ day, sessions } in talksByDay" :key="day" class="mt-4">
      <h3 class="font-heading text-sm text-muted">{{ formatDay(day) }}</h3>
      <ul class="mt-2 grid gap-4">
        <li v-for="session in sessions" :key="session.id">
          <SessionsCard :session="session" />
        </li>
      </ul>
    </section>
  </article>
</template>
