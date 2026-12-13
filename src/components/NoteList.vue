<script setup lang="ts">
import { ref, onMounted } from 'vue'
import type { Note } from '@/types'
import NoteForm from './NoteForm.vue'

const notes = ref<Note[]>([])

onMounted(async () => {
  const res = await fetch(`${import.meta.env.VITE_BACKEND_BASE_URL}/notes`)
  notes.value = await res.json()
})

// neue Notiz oben in die Liste einfügen, ohne neu zu laden
function addNote(note: Note) {
  notes.value.unshift(note)
}
</script>

<template>
  <NoteForm @created="addNote" />
  <p v-if="notes.length === 0">Noch keine Notizen vorhanden.</p>
  <ul>
    <li v-for="note in notes" :key="note.id">
      <strong>{{ note.title }}</strong>: {{ note.content }}
    </li>
  </ul>
</template>
