<template>
  <section class="flex flex-col gap-8">
    <UtilsLayoutTitle
      title="Diretório de Projeto"
      description="Um diretório de projeto bem estruturado, facilitando a navegação e manutenção do projeto."
    />

    <section class="flex flex-col">
      <UtilsLayoutSection
        color="from-orange-800 to-orange-900"
        icon="uil-folder-open"
        title="Estrtura de diretórios"
        description="Um diretório de projeto bem estruturado, facilitando a navegação e manutenção do projeto."
      >
        <section class="flex items-center justify-center gap-4">
          <UtilsLayoutCircle
            name="/module"
            icon="uil-folder-open"
            iconColor="text-orange-800"
            circleColor="bg-orange-800/20"
          />

          <div class="flex flex-col items-center gap-6">
            <div
              v-for="info in [
                {
                  name: '/services',
                  icon: 'uil-cog',
                  iconColor: 'text-green-500',
                  circleColor: 'bg-green-500/20'
                },
                {
                  name: '/models',
                  icon: 'uil-database',
                  iconColor: 'text-red-500',
                  circleColor: 'bg-red-500/20'
                },
                {
                  name: '/handlers',
                  icon: 'uil-sync',
                  iconColor: 'text-yellow-500',
                  circleColor: 'bg-yellow-500/20'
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
    </section>
  </section>
</template>

<script lang="ts" setup>

</script>