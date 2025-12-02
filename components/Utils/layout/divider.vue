<template>
  <div class="center-flex">
    <div class="w-[0.125rem] h-12" :class="lineClass" />
  </div>
</template>

<script setup>

  defineProps({
    lineClass: {
      type: String,
      default: 'bg-gray-500/10'
    }
  });

</script>