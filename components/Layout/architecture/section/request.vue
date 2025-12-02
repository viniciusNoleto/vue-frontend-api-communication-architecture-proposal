<template>
  <UtilsLayoutSection
    color="from-blue-500 to-blue-600"
    icon="uil-server-network"
    title="Request"
    description="Gerencia estados de loading e erros das requisições de forma reativa"
  >
    <LayoutArchitectureResponsibilities
      :responsibilities="[
        'Gerenciar estados de loading',
        'Gerenciar erros de requisições',
        'Fornecer dados reativos'
      ]"
    />

    <section class="flex items-center justify-center gap-4">
      <UtilsLayoutCircle
        name="Service"
        icon="uil-cog"
        iconColor="text-green-500"
        circleColor="bg-green-500/15"
      />

      <UtilsLayoutCircleArrow direction="right" />

      <UtilsLayoutCircle
        name="Request"
        icon="uil-server-network"
        iconColor="text-blue-500"
        circleColor="bg-blue-500/20"
      />

      <div class="flex flex-col items-center gap-6">
        <div
          v-for="info in [
            {
              name: 'Data',
              icon: 'uil-database',
              iconColor: 'text-pink-500',
              circleColor: 'bg-pink-500/20'
            },
            {
              name: 'Loading',
              icon: 'uil-spinner-alt',
              iconColor: 'text-yellow-500',
              circleColor: 'bg-yellow-500/20'
            },
            {
              name: 'Error',
              icon: 'uil-exclamation-triangle',
              iconColor: 'text-red-500',
              circleColor: 'bg-red-500/20'
            },
          ]"
          :key="info.name"
          class="flex items-center justify-center gap-4"
        >
          <UtilsLayoutCircleArrow direction="right" />

          <UtilsLayoutCircle
            :name="info.name"
            :icon="info.icon"
            :iconColor="info.iconColor"
            :circleColor="info.circleColor"
          />
        </div>
      </div>
    </section>
  </UtilsLayoutSection>
</template>

<script setup lang="ts">
</script>

