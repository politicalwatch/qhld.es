<template>
  <div
    id="parliamentarygroups"
    class="o-container o-section u-margin-bottom-10"
  >
    <page-header title="Grupos parlamentarios" />
    <loader
      v-if="groupsStatus === 'pending' || groupsStatus === 'idle'"
      title="Cargando grupos parlamentarios"
      subtitle="Puede llevar algun tiempo"
    />
    <NotFound
      v-else-if="groupsStatus === 'error'"
      message="No se han podido cargar los grupos parlamentarios. Inténtalo de nuevo más tarde."
    />
    <NotFound
      v-else-if="allParliamentaryGroups.length === 0"
      message="No hay grupos parlamentarios disponibles en este momento."
    />
    <CardGrid
      v-else
      :items="allParliamentaryGroups"
      type="parliamentarygroup"
      layout="medium"
    />
  </div>
</template>

<script setup>
definePageMeta({ name: 'parliamentarygroups' });
useSeoMeta({
  title: 'Grupos parlamentarios',
  ogTitle: 'Grupos parlamentarios',
  ogType: 'website',
});
import CardGrid from "@/components/CardGrid.vue";
import Loader from "@/components/Loader.vue";
import PageHeader from "@/components/PageHeader.vue";
import NotFound from "@/components/NotFound.vue";

const { data: allParliamentaryGroups, status: groupsStatus } = await useParliamentaryGroups();
</script>
