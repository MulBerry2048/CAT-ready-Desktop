<script setup>
defineProps({ modelValue: { type: Boolean, default: false }, label: String })
const emit = defineEmits(['update:modelValue'])
</script>

<template>
  <label class="toggle row">
    <input
      type="checkbox"
      :checked="modelValue"
      @change="emit('update:modelValue', $event.target.checked)"
    />
    <span>{{ label }}</span>
  </label>
</template>
