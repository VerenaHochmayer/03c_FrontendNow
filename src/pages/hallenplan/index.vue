<script setup lang="ts">
// Rendering: SSG, gleiche Begründung wie die Speaker-Liste (statisch, für alle gleich)
// (siehe docs/schritt2/01-rendering-strategie-adr.md)
useSeoMeta({
  title: 'Hallenplan – FrontendNow',
  description: 'Die Räume der FrontendNow und ihre Vorträge.',
})
</script>

<template>
  <section>
    <h1 class="text-2xl">Hallenplan</h1>
    <p class="mt-2 text-muted">Wähle einen Raum, um seine Vorträge zu sehen.</p>
    <RoomsPlan class="mt-6" />
  </section>
</template>
