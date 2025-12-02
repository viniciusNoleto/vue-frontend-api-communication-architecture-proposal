<template>
  <div class="flex flex-col items-center gap-1 h-[4.5rem]">
    <div
      class="center-flex w-12 h-12 rounded-full"
      :class="circleColor"
    >
      <Icon
        :name="icon"
        class="text-2xl"
        :class="iconColor"
      />
    </div>

    <span class="text-sm font-medium">
      {{ name }}
    </span>
  </div>
</template>

<script lang="ts" setup>

  defineProps<{
    name: string;
    icon: string;
    iconColor?: string;
    circleColor: string;
  }>();

</script>