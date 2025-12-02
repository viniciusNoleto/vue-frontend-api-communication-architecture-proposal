<template>
  <section class="flex flex-col gap-8">
    <UtilsLayoutTitle
      title="Problemas na Comunicação com a API"
      description="A desorganização na estrutura de comunicação com API e seus impactos."
    />

    <section class="flex flex-col">
      <UtilsLayoutSection
        color="from-rose-500 to-rose-600"
        icon="material-symbols:layers-clear-rounded"
        title="Estrutura de camadas de comunicação"
        description="A desorganização na estrutura de comunicação com API e seus impactos."
      >
        <section
          ref="parent"
          class="flex flex-col gap-4"
        >
          <div
            v-for="layer in layers"
            :key="layer.label"
            class="rounded-lg center-flex text-sm font-semibold text-white p-3 uppercase group"
            :class="layer.class"
          >
            <span class="group-hover:scale-110 transition-all duration-75 ease-linear">
              {{ layer.label }}
            </span>
          </div>
        </section>
      </UtilsLayoutSection>

      <UtilsLayoutDivider />

      <UtilsLayoutSection
        color="from-fuchsia-500 to-fuchsia-600"
        icon="material-symbols:layers-clear-rounded"
        title="Desorganização nos componentes"
        description="A inconsistência na forma como os componentes interagem com a API."
      >
        <section class="center-flex gap-5">
          <div class="center-flex flex-col gap-2">
            <div
              class="center-flex w-12 h-12 rounded-full transition-all"
              :class="actualLayer.circleClass"
            >
              <Icon name="ic:round-question-mark" class="text-2xl" />
            </div>

            <span class="text-sm font-bold uppercase text-center w-20">
              {{ actualLayer.label }}
            </span>
          </div>

          <Icon name="ic:round-arrow-forward" class="text-2xl" />

          <div class="center-flex flex-col gap-2">
            <div
              class="center-flex w-12 h-12 rounded-full bg-gray-500/10"
            >
              <Icon name="rivet-icons:gears" class="text-xl" />
            </div>

            <span class="text-sm font-bold uppercase text-center w-20">
              API
            </span>
          </div>
        </section>
      </UtilsLayoutSection>
    </section>
  </section>
</template>

<script lang="ts" setup>

  
  const layers = ref([
    {
      label: 'Client',
      class: 'bg-primary-500',
      circleClass: 'bg-primary-500/10'
    },
    {
      label: 'Page',
      class: 'bg-blue-500',
      circleClass: 'bg-blue-500/10'
    },
    {
      label: 'Service',
      class: 'bg-green-500',
      circleClass: 'bg-green-500/10'
    },
    {
      label: 'Store',
      class: 'bg-amber-400',
      circleClass: 'bg-amber-400/10'
    }
  ]);

  const [parent] = useAutoAnimate({
    duration: 500
  })

  setInterval(() => {
    layers.value.sort(() => Math.random() - 0.5);
  }, 5000);

  const actualLayer = computed(() => layers.value[0]);

</script>