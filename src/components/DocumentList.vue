<script setup lang="ts">
import { computed } from "vue";
import { useDocumentStore } from "@/stores/documentStore";
import type { Document } from "@/types/document";

interface Props {
  documents: Document[];
}

defineProps<Props>();

const documentStore = useDocumentStore();

const selectedDocument = computed(() => documentStore.selectedDocument);

const handleDocumentClick = async (document: Document) => {
  await documentStore.selectDocument(document);
};
</script>

<template>
  <div class="document-list">
    <div class="documents">
      <div
        v-for="document in documents"
        :key="document.id"
        :class="[
          'document-item',
          {
            'document-item--selected': selectedDocument?.id === document.id,
            'document-item--loading':
              documentStore.isLoading && selectedDocument?.id === document.id,
          },
        ]"
        @click="handleDocumentClick(document)"
      >
        <div class="document-icon">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M4 16L8.5 10.5L13 14L20 6V18H4V16Z" fill="currentColor" />
            <path d="M2 4H22V20H2V4Z" stroke="currentColor" stroke-width="2" fill="none" />
          </svg>
        </div>
        <div class="document-info">
          <h3 class="document-name">{{ document.name }}</h3>
          <p class="document-size">{{ document.size }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.document-list {
  flex: 1;
}

.documents {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.document-item {
  display: flex;
  align-items: center;
  padding: 1rem;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
  background: #fff;

  &:hover {
    border-color: #007bff;
    box-shadow: 0 2px 8px rgba(0, 123, 255, 0.1);
  }

  &--selected {
    background: #007bff;
    border-color: #007bff;
    color: #fff;

    .document-name,
    .document-size {
      color: #fff;
    }

    .document-icon {
      color: #fff;
    }
  }

  &--loading {
    opacity: 0.7;
    cursor: wait;
    pointer-events: none;
  }
}

.document-icon {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 1rem;
  color: #666;
  flex-shrink: 0;
}

.document-info {
  flex: 1;
  min-width: 0;
}

.document-name {
  font-size: 1rem;
  font-weight: 600;
  color: #333;
  margin: 0 0 0.25rem 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.document-size {
  font-size: 0.875rem;
  color: #666;
  margin: 0;
}
</style>
