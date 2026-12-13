<script setup lang="ts">
import { ref } from 'vue'
import type { Note } from '@/types'

const emit = defineEmits<{
  created: [note: Note]
}>()

const title = ref('')
const content = ref('')
const error = ref('')
const saving = ref(false)

async function save() {
  error.value = ''
  if (!title.value.trim()) {
    error.value = 'Bitte einen Titel eingeben.'
    return
  }
  saving.value = true
  try {
    const res = await fetch(`${import.meta.env.VITE_BACKEND_BASE_URL}/notes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: title.value, content: content.value }),
    })
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`)
    }
    const saved: Note = await res.json()
    emit('created', saved)
    title.value = ''
    content.value = ''
  } catch {
    error.value = 'Speichern fehlgeschlagen. Ist das Backend erreichbar?'
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <form class="note-form" @submit.prevent="save">
    <h3>Neue Notiz</h3>
    <input v-model="title" placeholder="Titel" type="text" />
    <textarea v-model="content" placeholder="Inhalt" rows="3"></textarea>
    <button type="submit" :disabled="saving">{{ saving ? 'Speichert…' : 'Speichern' }}</button>
    <p v-if="error" class="error">{{ error }}</p>
  </form>
</template>

<style scoped>
.note-form {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  max-width: 400px;
  margin-bottom: 1.5rem;
}
.error {
  color: #c0392b;
}
</style>
