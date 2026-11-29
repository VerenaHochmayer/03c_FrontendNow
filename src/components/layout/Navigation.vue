<script setup lang="ts">
const links = [
  { to: '/sessions', label: 'Programm' },
  { to: '/speakers', label: 'Speaker' },
  { to: '/hallenplan', label: 'Hallenplan' },
  { to: '/mein-programm', label: 'Mein Programm' },
]

const route = useRoute()

// Aktiv ist ein Menüpunkt auch auf seinen Unterseiten, z. B. „Programm“ auf /sessions/s01
const isActive = (path: string) => route.path === path || route.path.startsWith(`${path}/`)
</script>

<template>
  <nav aria-label="Hauptnavigation">
    <!-- Mit vier Menüpunkten am Handy umbrechen, statt Menüpunkte zweizeilig zu zeigen -->
    <ul class="flex flex-wrap gap-x-4 gap-y-1 font-heading text-sm">
      <li v-for="link in links" :key="link.to" class="whitespace-nowrap">
        <NuxtLink
          :to="link.to"
          :aria-current="isActive(link.to) ? 'page' : undefined"
          :class="isActive(link.to) ? 'bg-accent-primary px-1 text-on-accent' : 'text-primary'"
        >
          {{ link.label }}
        </NuxtLink>
      </li>
    </ul>
  </nav>
</template>
