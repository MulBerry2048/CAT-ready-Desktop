<script setup>
defineProps({ title: String, value: { type: [Number, String], default: '' }, hint: String })
</script>

<template>
  <div class="card">
    <div class="muted">{{ title }}</div>
    <div class="stat-num">{{ value }}</div>
    <div v-if="hint" class="muted">{{ hint }}</div>
  </div>
</template>
