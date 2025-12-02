<template>
  <UtilsLayoutSection
    color="from-orange-500 to-orange-600"
    icon="uil-sync"
    title="Handler"
    description="Gerencia estados de loading e erros das requisições de forma reativa"
  >
    <LayoutArchitectureResponsibilities
      :responsibilities="[
        'Conectar o BFF com a camada de visualização',
        'Receber parametros reativos da camada de visualização',
        'Enviar dados reativos para a camada de visualização',
      ]"
    />

    <section class="flex flex-col gap-8">
      <section class="flex justify-evenly">
        <div class="flex items-center gap-6">
          <div class="center-flex flex-col gap-1">
            <div class="center-flex w-12 h-12 rounded-full bg-primary-500/10">
              <Icon name="uil-database" class="text-2xl" />
            </div>

            <span class="text-sm font-medium">
              BFF
            </span>
          </div>

          <Icon name="material-symbols:handshake-outline-rounded" class="text-3xl text-orange-500" />

          <div class="center-flex flex-col gap-1">
            <div class="center-flex w-12 h-12 rounded-full bg-primary-500/10">
              <Icon name="uil-database" class="text-2xl" />
            </div>

            <span class="text-sm font-medium">
              Interface
            </span>
          </div>
        </div>
      </section>

      <UtilsLayoutCode name="app/example/handlers/getExampleLoadingRequestHandler.ts">
        <highlightjs
          language="typescript"
          :code="getExampleLoadingRequestHandlerCode"
        />
      </UtilsLayoutCode>
    </section>
  </UtilsLayoutSection>
</template>

<script setup lang="ts">

  const getExampleLoadingRequestHandlerCode = `import { useGetExampleService } from '../services/getExampleService';

export const useGetExampleLoadingRequestHandler = defineHandler((
  example_id: ReactiveData<string>,
  config: RequestParameters<typeof useLoadingRequest> = {}
) => {
  const { getExampleService } = useGetExampleService();

  return useLoadingRequest('useGetExampleLoadingRequestHandler', {
    ...config,
    apiFunction: () => getExampleService(useReactiveData(example_id)),
  });

});`;

</script>
