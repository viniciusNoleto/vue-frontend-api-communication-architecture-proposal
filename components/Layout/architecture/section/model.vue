<template>
  <UtilsLayoutSection
    color="from-pink-500 to-pink-600"
    icon="uil-database"
    title="Model"
    description="Modelos de dados com classes tipadas e transformações de dados"
  >
    <section class="flex flex-col gap-10">
      <LayoutArchitectureResponsibilities
        :responsibilities="[
          'Tipar a o formato de dados que vem da API',
          'Transformar dados brutos',
        ]"
      />

      <section class="flex flex-col gap-8">
        <section class="flex justify-evenly">
          <div class="flex items-center gap-2">
            <UtilsLayoutCircle
              name="API"
              icon="uil-database"
              circleColor="bg-gray-500/10"
            />

            <UtilsLayoutCircleArrow class="text-rose-500" icon="iconamoon:sign-equal-bold" />

            <UtilsLayoutCircle
              name="Interface"
              icon="uil-database"
              circleColor="bg-gray-500/10"
            />
          </div>

          <div class="flex items-center gap-6">
            <UtilsLayoutCircle
              name="Aplicação"
              icon="uil-database"
              circleColor="bg-gray-500/10"
            />

            <UtilsLayoutCircleArrow class="text-rose-500" icon="iconamoon:sign-equal-bold" />

            <UtilsLayoutCircle
              name="Modal"
              icon="uil-database"
              circleColor="bg-gray-500/10"
            />
          </div>
        </section>

        <section class="flex justify-evenly">
          <div class="flex items-center gap-6">
            <UtilsLayoutCircle
              name="Interface"
              icon="uil-database"
              circleColor="bg-gray-500/10"
            />
            
            <div class="flex flex-col items-center gap-1 h-[4.5rem]">
              <div class="center-flex h-12 text-2xl text-rose-500 gap-2 *:leading-none">
                <Icon name="iconamoon:sign-equal-bold" />

                <span class="text-md font-semibold">
                  ou
                </span>

                <Icon name="fluent:equal-off-12-regular" />
              </div>
            </div>

            <UtilsLayoutCircle
              name="Model"
              icon="uil-database"
              circleColor="bg-gray-500/10"
            />
          </div>
        </section>

        <UtilsLayoutCode name="app/example/models/Example.ts">
          <highlightjs
            language="typescript"
            :code="exampleModelCode"
          />
        </UtilsLayoutCode>
      </section>
    </section>
  </UtilsLayoutSection>
</template>

<script setup lang="ts">

  const exampleModelCode = `interface IExample {
  id: number;
  name: string;
  descriptions?: string[]; // Um grande causador de bugs é esperar um array e receber um valor nulo ou vazio
}

class Example {
  id: number;
  name: string;
  descriptions: string[];

  constructor(json: IExample) {
    this.id = json.id;
    this.name = json.name;
    this.descriptions = json.descriptions || []; // Dessa forma, podemos garantir que descriptions será sempre um array
  }
}`;
</script>
