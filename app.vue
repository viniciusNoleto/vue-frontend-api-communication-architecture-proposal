<template>
  <section class="flex flex-col relative min-h-screen overflow-x-hidden">
    <NuxtLoadingIndicator :color="PRIMARY_COLOR" />

    <LayoutHeader />

    <section class="center-flex flex-col py-14 bg-gradient-to-b from-transparent to-primary-50/30 dark:to-primary-950/20 px-14">
      <UtilsWrapper class="flex flex-col gap-16">
        <LayoutMe id="me" />

        <div class="center-flex">
          <div class="h-px w-[80%] bg-gradient-to-r from-transparent via-gray-500/35 to-transparent"/>
        </div>

        <LayoutProblems id="problems" />

        <div class="center-flex">
          <div class="h-px w-[80%] bg-gradient-to-r from-transparent via-gray-500/35 to-transparent"/>
        </div>
  
        <LayoutArchitecture id="architecture" />

        <div class="center-flex">
          <div class="h-px w-[80%] bg-gradient-to-r from-transparent via-gray-500/35 to-transparent"/>
        </div>

        <LayoutDirectory id="directory" />
      </UtilsWrapper>
    </section>
  </section>
</template>

<script setup>

  import { PRIMARY_COLOR } from './common/constants/colors';

  useSeoMeta({
    title: "Tech Talk - Arquitetura BFF"
  });

</script>

<style lang="css" scoped>

</style>
