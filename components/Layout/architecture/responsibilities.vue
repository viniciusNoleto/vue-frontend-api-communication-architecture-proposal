<template>
  <section class="flex flex-col gap-4 rounded-xl p-6 shadow border border-gray-500/20">
    <h4 class="text-xl font-semibold flex items-center gap-2">
      <Icon
        name="uil-check-circle"
        class="text-primary-500 text-2xl"
      />

      Responsabilidades
    </h4>

    <div class="flex flex-col gap-2">
      <div
        v-for="responsibility in responsibilities"
        :key="responsibility"
        class="flex items-center gap-1 group"
      >
        <Icon
          name="solar:alt-arrow-right-bold"
          class="text-primary-500 text-lg transition-transform group-hover:translate-x-1"
        />

        <span class="text-gray-700 dark:text-gray-300">
          {{ responsibility }}
        </span>
      </div>
    </div>
  </section>
</template>

<script lang="ts" setup>

  defineProps<{
    responsibilities: string[];
  }>();

</script>