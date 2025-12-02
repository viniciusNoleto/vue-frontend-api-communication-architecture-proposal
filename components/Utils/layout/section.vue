<template>
  <section class="bg-white rounded-2xl shadow-xl overflow-hidden">
    <div
      class="text-white p-6 bg-gradient-to-br flex items-center gap-4"
      :class="color"
    >
      <div class="h-16 w-16 rounded-full bg-white/20 center-flex">
        <Icon
          :name="icon"
          class="text-4xl"
        />
      </div>

      <div class="grow flex flex-col gap-0">
        <h3 class="text-xl font-semibold text-white">
          {{ title }}
        </h3>

        <p class="text-white/90 text-sm font-medium">
          {{ description }}
        </p>
      </div>
    </div>

    <section class="flex flex-col gap-12 p-8">
      <slot />
    </section>
  </section>
</template>

<script setup lang="ts">

  defineProps<{
    color: string;
    icon: string;
    title: string;
    description: string;
  }>();

</script>
