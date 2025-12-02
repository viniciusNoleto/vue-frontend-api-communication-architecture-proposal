<template>
  <div class="bg-gray-900 dark:bg-gray-950 rounded-lg p-6 overflow-x-auto text-sm text-gray-100 font-mono flex flex-col gap-4">
    <div class="flex items-center justify-between">
      <span class="font-bold text-md leading-none">
        {{ name }}
      </span>

      <div class="flex items-center gap-2">
        <div
          v-for="circle in ['bg-green-500', 'bg-yellow-500', 'bg-red-500']"
          :key="circle"
          class="w-2 h-2 rounded-full"
          :class="circle"
        />
      </div>
    </div>

    <slot />
  </div>
</template>

<script lang="ts" setup>

  defineProps<{
    name: string;
  }>();

</script>