<script setup lang="ts">
import { onMounted } from "vue";
import { useDocumentStore } from "@/stores/documentStore";
import AppHeader from "@/components/AppHeader.vue";
import AppSidebar from "@/components/AppSidebar.vue";
import AppMain from "@/components/AppMain.vue";

const documentStore = useDocumentStore();

onMounted(() => {
  documentStore.fetchDocuments();
});
</script>

<template>
  <div class="app">
    <AppHeader />
    <div class="app-content">
      <AppSidebar />
      <AppMain />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.app-content {
  display: flex;
  flex: 1;
}
</style>
