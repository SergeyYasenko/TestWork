<script setup lang="ts">
import { computed } from "vue";
import { useDocumentStore } from "@/stores/documentStore";
import DocumentDetail from "@/components/DocumentDetail.vue";
import LoadingSpinner from "@/components/LoadingSpinner.vue";

const documentStore = useDocumentStore();

const selectedDocument = computed(() => documentStore.selectedDocument);
</script>

<template>
  <main class="app-main">
    <div class="main-content">
      <LoadingSpinner
        v-if="documentStore.isLoading && !selectedDocument"
        size="large"
        message="Загрузка документа..."
      />

      <div v-else-if="selectedDocument" class="document-detail-wrapper">
        <DocumentDetail :document="selectedDocument" />
        <div v-if="documentStore.isLoading" class="loading-overlay">
          <LoadingSpinner size="medium" message="Переключение документа..." />
        </div>
      </div>

      <div v-else class="no-selection">
        <div class="placeholder-image">
          <svg
            width="120"
            height="120"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M4 16L8.5 10.5L13 14L20 6V18H4V16Z" fill="#ccc" />
            <path d="M2 4H22V20H2V4Z" stroke="#ccc" stroke-width="2" fill="none" />
          </svg>
        </div>
        <p>Выберите документ для просмотра</p>
      </div>
    </div>
  </main>
</template>

<style lang="scss" scoped>
.app-main {
  flex: 1;
  background: #f8f9fa;
  overflow-y: auto;
}

.main-content {
  padding: 2rem;
  margin: 0 auto;

  @media (max-width: 768px) {
    .main-content {
      padding: 1rem;
    }
  }
}

.document-detail-wrapper {
  position: relative;
}

.loading-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(255, 255, 255, 0.9);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10;
  border-radius: 8px;
}

.no-selection {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 400px;
  text-align: center;
  color: #666;

  @media (max-width: 768px) {
    .no-selection {
      height: 300px;
    }
  }
}

.placeholder-image {
  margin-bottom: 1rem;
  opacity: 0.5;
}

.placeholder-image svg {
  width: 120px;
  height: 120px;

  @media (max-width: 768px) {
    .placeholder-image svg {
      width: 80px;
      height: 80px;
    }
  }
}
</style>
