<script setup lang="ts">
import { computed } from "vue";
import { useDocumentStore } from "@/stores/documentStore";
import DocumentSearch from "@/components/DocumentSearch.vue";
import DocumentList from "@/components/DocumentList.vue";
import LoadingSpinner from "@/components/LoadingSpinner.vue";
import ErrorMessage from "@/components/ErrorMessage.vue";

const documentStore = useDocumentStore();

const filteredDocuments = computed(() => documentStore.filteredDocuments);

const handleRetry = () => {
  documentStore.fetchDocuments();
  documentStore.searchQuery = "";
};
</script>

<template>
  <aside class="app-sidebar">
    <div class="sidebar-content">
      <DocumentSearch />

      <div class="results-section">
        <h2 class="section-title">Результаты</h2>

        <LoadingSpinner
          v-if="documentStore.isLoading"
          size="small"
          message="Загрузка документов..."
        />

        <ErrorMessage
          v-else-if="documentStore.error"
          :message="documentStore.error"
          :on-retry="handleRetry"
        />

        <DocumentList v-else :documents="filteredDocuments" />
      </div>
    </div>
  </aside>
</template>

<style lang="scss" scoped>
.app-sidebar {
  width: 350px;
  background: #fff;
  border-right: 1px solid #e0e0e0;
  overflow-y: auto;

  @media (max-width: 768px) {
    width: 100%;
  }
}

.sidebar-content {
  padding: 1.5rem;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.results-section {
  flex: 1;
  margin-top: 1rem;
}

.section-title {
  font-size: 1.1rem;
  font-weight: 700;
  color: #333;
  margin-bottom: 1rem;
}

@media (max-width: 768px) {
  .app-sidebar {
    max-height: 50vh;
    overflow-y: auto;
  }

  .sidebar-content {
    padding: 1rem;
  }
}
</style>
