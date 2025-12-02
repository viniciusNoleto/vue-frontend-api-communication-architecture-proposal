<template>
  <section class="flex flex-col gap-8">
    <UtilsLayoutTitle
      title="Arquitetura de Comunicação com a API"
      description="Uma arquitetura bem estruturada que separa responsabilidades em camadas distintas, facilitando manutenção, testes e escalabilidade."
    />

    <section class="flex flex-col">
      <LayoutArchitectureSectionClient />

      <UtilsLayoutDivider />

      <LayoutArchitectureSectionModel />

      <UtilsLayoutDivider />

      <LayoutArchitectureSectionService />

      <UtilsLayoutDivider line-class="bg-gradient-to-b from-gray-500/20 to-transparent rounded-b-full" />

      <div class="center-flex gap-2 text-center text-sm font-semibold text-gray-500 py-2">
        <u class="decoration-red-500 decoration-2">Fim das camadas estáticas</u>

        e

        <u class="decoration-green-500 decoration-2">Início das camadas reativas</u>
      </div>

      <UtilsLayoutDivider lineClass="bg-gradient-to-t from-gray-500/20 to-transparent rounded-t-full" />

      <LayoutArchitectureSectionRequest />

      <UtilsLayoutDivider />

      <LayoutArchitectureSectionHandler />

      <UtilsLayoutDivider />

      <LayoutArchitectureSectionView />
    </section>
  </section>
</template>

<script setup lang="ts">

  interface Layer {
    name: string;
    description: string;
    color: string;
    icon: string;
    responsibilities: string[];
  }

  const layers: Layer[] = [
    {
      name: 'Request',
      description: 'Gerencia as requisições da API de forma centralizada e reutilizável',
      color: 'from-blue-500 to-blue-600',
      icon: 'uil-server-network',
      responsibilities: [
        'Gerenciar estados de loading',
        'Tratar erros de requisições',
        'Fornecer dados reativos',
        'Simplificar uso nos componentes'
      ]
    },
  ];

</script>
