<template>
  <section class="h-20">
    <header class="fixed center-flex backdrop-blur-md h-20 w-full shadow-md z-20">
      <nav class="max-w-[60rem] w-full flex justify-between gap-12 mx-6">
        <NuxtLink
          class="font-bold text-sm flex items-center text-primary-600 p-1 px-2 relative before:absolute dark:before:bg-white before:inset-0 before:z-[-1] before:skew-x-12"
          to="#"
        >
          <NuxtImg
            v-if="!exampleStore.name"
            src="/images/logotipo.png"
            class="h-10"
          />

          <span v-else>
            {{ exampleStore.name }}
          </span>
        </NuxtLink>
      </nav>
    </header>
  </section>
</template>

<script lang="ts" setup>

  const colorMode = useColorMode();

  function changeColorMode() {
    colorMode.preference = colorMode.preference === 'dark' ? 'light' : 'dark';
  }

  const exampleStore = useExampleStore();

</script>
