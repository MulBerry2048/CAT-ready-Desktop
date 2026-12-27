<script setup>
import { ref } from 'vue'
import { speak } from '../services/tts.js'

defineProps({ word: Object })

function onSpeak() {
  if (word.value) speak(word.value)
}
</script>

<template>
  <div class="card">
    <div class="row">
      <strong>{{ word.word }}</strong>
      <span class="muted">{{ word.phonetic }}</span>
      <button @click="onSpeak">发音</button>
    </div>
    <p>{{ word.meaning }}</p>
    <p class="muted">{{ word.example }}</p>
  </div>
</template>
