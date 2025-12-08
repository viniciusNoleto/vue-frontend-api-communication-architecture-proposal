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

      <section class="flex flex-col gap-6">
        <section class="flex flex-col gap-2">
          <div class="flex items-center gap-2 font-semibold">
            <div class="center-flex w-6 h-6 rounded bg-green-500 text-white text-xl">
              <Icon name="uil-cog" />
            </div>
  
            Uso simples
          </div>
  
          <UtilsLayoutCode name="app/example/services/getExampleService.ts">
            <highlightjs
              language="ts"
              :code="getExampleServiceCode"
            />
          </UtilsLayoutCode>
        </section>

        <section class="flex flex-col gap-2">
          <div class="flex items-center gap-2 font-semibold">
            <div class="center-flex w-6 h-6 rounded bg-pink-500 text-white text-xl">
              <Icon name="uil-database" />
            </div>
  
            Uso com model
          </div>
  
          <UtilsLayoutCode name="app/example/services/getMappedExampleService.ts">
            <highlightjs
              language="ts"
              :code="getMappedExampleServiceCode"
            />
          </UtilsLayoutCode>
        </section>

        <section class="flex flex-col gap-2">
          <div class="flex items-center gap-2 font-semibold">
            <div class="center-flex w-6 h-6 rounded bg-yellow-500 text-white text-xl">
              <Icon name="uil-database" />
            </div>

            Uso com cache
          </div>

          <UtilsLayoutCode name="app/example/caches/getExampleCache.ts">
            <highlightjs
              language="ts"
              :code="getExampleCacheStore"
            />
          </UtilsLayoutCode>

          <UtilsLayoutCode name="app/example/services/getCachedExampleService.ts">
            <highlightjs
              language="ts"
              :code="getCachedExampleServiceCode"
            />
          </UtilsLayoutCode>
        </section>
      </section>
    </section>
  </UtilsLayoutSection>
</template>

<script setup lang="ts">

  const getExampleServiceCode = `import { usePhpApiClient } from "~/clients/phpApiClient";
import type { IExample } from "../models/Example";

export const useGetExampleService = defineService(() => {

  const client = usePhpApiClient();

  function getExample(example_id: string|number) {
    return client.get<IExample>({
      url: 'examples/' + example_id,
    });
  }

  return {
    getExampleService: getExample,
  };

});`;

  const getMappedExampleServiceCode = `import { usePhpApiClient } from "~/clients/phpApiClient";
import type { IExample } from "../models/Example";
import { Example } from "../models/Example";

export const useGetMappedExampleService = defineService(() => {

  const client = usePhpApiClient();

  function getMappedExample(example_id: string|number) {
    return client.get<IExample>({
      url: 'examples/' + example_id,
    });
  }

  const getMappedExampleService = useSingleMapper(getMappedExample, Example);

  return {
    getMappedExampleService,
  };

});`;

  const getExampleCacheStore = `import { defineStore } from 'pinia';
import type { IExample } from '../models/Example';

export const useGetExampleCache = defineStore('getExampleCache', () => {

  const getExampleResponse = ref<ApiGenericResponse<IExample>>();

  function setGetExampleResponse(getExample: ApiGenericResponse<IExample>) {
    getExampleResponse.value = getExample;
  }

  function getGetExampleResponse() {
    return getExampleResponse.value;
  }

  function clearGetExampleResponse() {
    getExampleResponse.value = undefined;
  }

  function getExampleResponseIsValid() {
    return !!getExampleResponse.value?.data;
  }

  return {
    setGetExampleResponse,
    getGetExampleResponse,
    getExampleResponseIsValid,
    clearGetExampleResponse
  }

});
`

  const getCachedExampleServiceCode = `import { usePhpApiClient } from "~/clients/phpApiClient";
import { useGetExampleCache } from "../caches/getExampleCache";
import type { IExample } from "../models/Example";


export const useGetCachedExampleService = defineService(() => {

  const client = usePhpApiClient();

  function getExample(example_id: string|number) {
    return client.get<IExample>({
      url: 'examples/' + example_id,
    });
  }

  const getExampleCache = useGetExampleCache();

  const getExampleService = useCacheableService(getExample, {
    get: getExampleCache.getGetExampleResponse,
    set: getExampleCache.setGetExampleResponse,
    isValid: getExampleCache.getExampleResponseIsValid,
  });

  return {
    getExampleService,
  };

});
`;

</script>

