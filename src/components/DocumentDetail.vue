<script setup lang="ts">
import { useDocumentStore } from "@/stores/documentStore";
import type { Document } from "@/types/document";

interface Props {
  document: Document;
}

const props = defineProps<Props>();
const documentStore = useDocumentStore();

const handleDownload = () => {
  documentStore.downloadDocument(props.document.id);
};

const handleDelete = () => {
  if (confirm("Вы уверены, что хотите удалить этот документ?")) {
    documentStore.deleteDocument(props.document.id);
  }
};
</script>

<template>
  <div class="document-detail">
    <div class="document-preview">
      <div class="preview-image">
        <img width="100%" height="100%" :src="document.image" />
      </div>
    </div>

    <div class="document-info">
      <h1 class="document-title">{{ document.name }}</h1>

      <div class="document-actions">
        <button class="btn btn--download" @click="handleDownload">Скачать</button>
        <button class="btn btn--delete" @click="handleDelete" :disabled="!document.image">
          Удалить
        </button>
      </div>

      <div class="document-description">
        <h3 class="description-title">Описание:</h3>
        <p class="description-text">{{ document.description }}</p>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.document-detail {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  align-items: start;

  @media (max-width: 1200px) {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
}

.document-preview {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 300px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  background: #fff;
}

.preview-image {
  opacity: 0.5;

  svg {
    width: 120px;
    height: 120px;
  }
}

.document-info {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.document-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: #333;
  margin: 0;
}

.document-actions {
  display: flex;
  gap: 1rem;
}

.btn {
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  border: 2px solid transparent;

  &--download {
    background: #fff;
    color: #007bff;
    border-color: #007bff;

    &:hover {
      background: #007bff;
      color: #fff;
    }
  }

  &--delete {
    background: #fff;
    color: #dc3545;
    border-color: #dc3545;

    &:hover:not(:disabled) {
      background: #dc3545;
      color: #fff;
    }

    &:disabled {
      background: #f8f9fa;
      color: #6c757d;
      border-color: #dee2e6;
      cursor: not-allowed;
    }
  }
}

.document-description {
  .description-title {
    font-size: 1.1rem;
    font-weight: 700;
    color: #333;
    margin: 0 0 0.5rem 0;
  }

  .description-text {
    color: #666;
    line-height: 1.6;
    margin: 0;
  }
}

@media (max-width: 768px) {
  .document-detail {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }

  .document-preview {
    min-height: 200px;
  }
}
</style>
