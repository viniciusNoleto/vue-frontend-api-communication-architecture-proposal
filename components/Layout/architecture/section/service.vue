<template>
  <UtilsLayoutSection
    color="from-green-500 to-green-600"
    icon="uil-cog"
    title="Service"
    description="Gerencia as informações reativas das requisições da API"
  >
    <LayoutArchitectureResponsibilities
      :responsibilities="[
        'Utilizar o client HTTP',
        'Aplicar tipagem e mapeamento de dados',
        'Encapsular lógica de negócio'
      ]"
    />

    <section class="flex flex-col gap-8">
      <section class="flex items-center justify-center gap-4 flex-wrap">
        <UtilsLayoutCircle
          name="Service"
          icon="uil-cog"
          iconColor="text-green-500"
          circleColor="bg-green-500/15"
        />

        <UtilsLayoutCircleArrow direction="right" />

        <UtilsLayoutCircle
          name="Client"
          icon="fluent:communication-16-regular"
          iconColor="text-purple-500"
          circleColor="bg-purple-500/20"
        />

        <UtilsLayoutCircleArrow direction="right" />

        <UtilsLayoutCircle
          name="API"
          icon="uil-server-network"
          iconColor="text-blue-500"
          circleColor="bg-blue-500/20"
        />

        <UtilsLayoutCircleArrow direction="left" />

        <div class="flex flex-col items-center gap-1">
          <UtilsLayoutCircle
            name="Model"
            icon="uil-database"
            iconColor="text-pink-500"
            circleColor="bg-pink-500/15"
          />

          <Icon
            name="uil-arrow-down"
            class="text-2xl mb-2"
          />

          <UtilsLayoutCircle
            name="Service"
            icon="uil-cog"
            iconColor="text-green-500"
            circleColor="bg-green-500/15"
          />

          <Icon
            name="uil-arrow-up"
            class="text-2xl"
          />

          <UtilsLayoutCircle
            name="Cache"
            icon="uil-database"
            iconColor="text-yellow-500"
            circleColor="bg-yellow-500/15"
          />
        </div>

        <UtilsLayoutCircleArrow direction="right" />

        <UtilsLayoutCircle
          name="Request"
          icon="uil-server-network"
          iconColor="text-blue-500"
          circleColor="bg-blue-500/20"
        />
      </section>

      <UtilsLayoutCode name="app/example/services/getExampleService.ts">
        <highlightjs
          language="ts"
          :code="getExampleServiceCode"
        />
      </UtilsLayoutCode>
    </section>
  </UtilsLayoutSection>
</template>

<script setup lang="ts">

  const getExampleServiceCode = `import { usePhpApiClient } from "~/clients/phpApiClient";
import type { IExample } from "../models/Example";
import { Example } from "../models/Example";

export const useGetExampleService = defineService(() => {

  const client = usePhpApiClient();

  function getExample(example_id: string|number) {
    return client.get<IExample>({
      url: 'examples/' + example_id,
    });
  }

  const getExampleMapper = useSingleMapper(getExample, Example);

  return {
    getExampleService: getExampleMapper,
  };

});`;

</script>

