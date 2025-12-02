<template>
  <div class="flex flex-col items-center gap-1 h-[4.5rem]">
    <div class="center-flex w-12 h-12">
      <Icon
        :name="icon || `uil-arrow-${direction}`"
        class="text-2xl"
      />
    </div>
  </div>
</template>

<script lang="ts" setup>

  defineProps<{
    direction?: 'left' | 'right' | 'up' | 'down';
    icon?: string;
  }>();

</script>