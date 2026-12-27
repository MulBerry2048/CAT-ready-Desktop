<script setup>
import { ref, onUnmounted } from 'vue'

const props = defineProps({ duration: { type: Number, default: 0 } })
const emit = defineEmits(['elapsed'])

const seconds = ref(0)
let timer = null

function stop() {
  if (timer) {
    clearInterval(timer)
    timer = null
  }
}

function start() {
  stop()
  timer = setInterval(() => {
    seconds.value += 1
    if (props.duration && seconds.value >= props.duration) {
      stop()
      emit('elapsed', seconds.value)
    }
  }, 1000)
}

defineExpose({ start, stop, seconds })
onUnmounted(stop)
</script>

<template>
  <div class="muted">已用时：{{ seconds }}s</div>
</template>
