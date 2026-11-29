<script setup lang="ts">
// Rendering: SSG, alle 4 Raum-Übersichten werden beim Build erzeugt
// (gleiche Begründung wie die Speaker-Profile, siehe docs/schritt2/01-rendering-strategie-adr.md)
const route = useRoute()
const { getRoom } = useConferenceData()

const room = getRoom(String(route.params.id))
if (!room) {
  throw createError({ statusCode: 404, statusMessage: 'Raum nicht gefunden', fatal: true })
}

useSeoMeta({
  title: `${room.name} – FrontendNow`,
  description: `Alle Vorträge im Raum ${room.name}.`,
})
</script>

<template>
  <RoomsDetail :room="room" />
</template>
