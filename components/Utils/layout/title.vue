<template>
  <div class="flex flex-col items-center gap-0 *:text-center">
    <h2 class="text-3xl font-bold">
      {{ title }}
    </h2>

    <p class="text-sm text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
      {{ description }}
    </p>
  </div>
</template>

<script lang="ts" setup>

  defineProps<{
    title: string;
    description: string;
  }>();

</script>