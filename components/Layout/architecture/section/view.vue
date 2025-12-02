<template>
  <UtilsLayoutSection
    color="from-cyan-500 to-cyan-600"
    icon="si:monitor-line"
    title="View"
    description="Camada de visualização que recebe dados reativos do BFF e exibe na interface"
  >
    <LayoutArchitectureResponsibilities
      :responsibilities="[
        'Trabalhar com dados reativos',
        'Receber dados da interface',
        'Exibir dados na interface'
      ]"
    />

    <section class="flex flex-col gap-8">
      <section class="flex flex-col gap-2">
        <div class="flex items-center gap-1">
          <Icon
            name="mdi:checkbox-marked"
            class="text-2xl text-green-500"
          />

          <span class="text-sm font-medium">
            Exemplo de uso
          </span>
        </div>

        <UtilsLayoutCode name="pages/example/index.vue">
          <highlightjs
            language="html"
            :code="goodExampleViewCode"
          />
        </UtilsLayoutCode>
      </section>

      <section class="flex flex-col gap-2">
        <div class="flex items-center gap-1">
          <Icon
            name="fa7-solid:times-square"
            class="text-2xl text-red-500"
          />

          <span class="text-sm font-medium">
            Exemplo do que queremos evitar
          </span>
        </div>

        <UtilsLayoutCode name="pages/example/index.vue">
          <highlightjs
            language="html"
            :code="badExampleViewCode"
          />
        </UtilsLayoutCode>
      </section>
    </section>
  </UtilsLayoutSection>
</template>

<script setup lang="ts">

  const goodExampleViewCode = `${'<script setup lang="ts">'}

  import { useGetExampleLoadingRequestHandler } from 'app/example/handlers/getExampleLoadingRequestHandler.ts'

  const example_id = ref(123)

  const {
    data: example,
    request: getExample,
    loading: exampleLoading,
    errors: exampleErrors,
  } = useGetExampleLoadingRequestHandler(example_id);

  getExample(); // Faz a requisição passando o valor de example_id reativamente

${'<\/script>'}`;

  const badExampleViewCode = `${'<script setup lang="ts">'}

  import type { IExample } from "app/example/models/Example";
  import { Example } from "app/example/models/Example";

  const example = ref<IExample>(null);

  const exampleLoading = ref(false);

  const exampleErrors = ref(null);

  async function getExample() {
    exampleLoading.value = true;

    await fetch('https://api.example.com/example').then(response => {
      example.value = new Example(response.data);
    }).catch(error => {
      exampleErrors.value = error;
    }).finally(() => {
      exampleLoading.value = false;
    });
  }

  getExample(123);

${'<\/script>'}`;

</script>

