<template>
  <UtilsLayoutSection
    color="from-purple-500 to-purple-600"
    icon="fluent:communication-16-regular"
    title="Client"
    description="Cliente HTTP base com gerenciamento automático de autenticação e refresh token"
  >
    <LayoutArchitectureResponsibilities
      :responsibilities="[
        'Gerenciar requisições HTTP',
        'Refresh token automático',
        'Formatação inicial de requisições'
      ]"
    />

    <section class="center-flex gap-3">
      <UtilsLayoutCircle
        name="Formato desconhecido"
        icon="ic:round-question-mark"
        iconColor="text-gray-500"
        circleColor="bg-gray-500/10"
      />

      <UtilsLayoutCircleArrow direction="right" />

      <UtilsLayoutCircle
        name="Client"
        icon="fluent:communication-16-regular"
        iconColor="text-purple-500"
        circleColor="bg-purple-500/10"
      />
      
      <UtilsLayoutCircleArrow direction="right" />
      
      <UtilsLayoutCircle
        name="Formato padronizado"
        icon="fluent:flowchart-16-regular"
        iconColor="text-green-500"
        circleColor="bg-green-500/10"
      />
    </section>

    <section class="flex flex-col gap-8">
      <section class="flex flex-col gap-2">
        <div class="flex items-center gap-2 font-semibold">
          <Icon name="skill-icons:php-dark" class="text-2xl" />

          PHP
        </div>

        <UtilsLayoutCode name="app/example/clients/phpApiClient.ts">
          <highlightjs
            language="typescript"
            :code="phpClientCode"
          />
        </UtilsLayoutCode>
      </section>

      <section class="flex flex-col gap-2">
        <div class="flex items-center gap-2 font-semibold">
          <Icon name="skill-icons:java-dark" class="text-2xl" />

          Java
        </div>

        <UtilsLayoutCode name="app/example/clients/javaApiClient.ts">
          <highlightjs
            language="typescript"
            :code="javaClientCode"
          />
        </UtilsLayoutCode>
      </section>
    </section>
  </UtilsLayoutSection>
</template>

<script setup lang="ts">

  const phpClientCode = `import { DefaultApiResponse } from "~/types/clients";

export const usePhpApiClient = defineClient(() => {
  function fetch<T>(method: Methods, config: RequestConfig): Promise<DefaultApiResponse<T>> {
    return new Promise((resolve, reject) => {
      $fetch(config.url, {
        method,
        body: config.body,
        params: config.params,
      }).then(response => {
        resolve({
          data: response.data,
          message: response.statusText,
        });
      }).catch(error => {
        reject(error.data);
      });
    });
  }
});`;

  const javaClientCode = `import { DefaultApiResponse } from "~/types/clients";

export const useJavApiaClient = defineClient(() => {
  function fetch<T>(method: Methods, config: RequestConfig): Promise<DefaultApiResponse<T>> {
    return new Promise((resolve, reject) => {
      $fetch(config.url, {
        method,
        body: config.body,
        params: config.params,
      }).then(response => {
        resolve(response.data);
      }).catch(error => {
        reject({
          data: error.data.data,
          message: error.data.message
        });
      });
    });
  }
});`;

</script>

