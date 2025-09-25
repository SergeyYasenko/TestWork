<script setup lang="ts">
import { storeToRefs } from "pinia";
import { useDocumentStore } from "@/stores/documentStore";

const documentStore = useDocumentStore();
const { searchId } = storeToRefs(documentStore);
</script>

<template>
  <div class="document-search">
    <h2 class="section-title">Поиск документа</h2>
    <div class="search-input-wrapper">
      <input
        v-model.number="searchId"
        type="number"
        maxlength="10"
        placeholder="Введите ID документа"
        class="search-input"
        :disabled="documentStore.isLoading"
      />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.document-search {
  margin-bottom: 2rem;
}

.section-title {
  font-size: 1.1rem;
  font-weight: 700;
  color: #333;
  margin-bottom: 1rem;
}

.search-input-wrapper {
  position: relative;
}

.search-input {
  width: 100%;
  padding: 0.75rem 1rem;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  font-size: 1rem;
  font-family: inherit;
  background: #fff;
  transition: border-color 0.2s ease;

  &:focus {
    outline: none;
    border-color: #007bff;
    box-shadow: 0 0 0 3px rgba(0, 123, 255, 0.1);
  }

  &::placeholder {
    color: #999;
  }

  &:disabled {
    background: #f8f9fa;
    cursor: not-allowed;
  }
}
</style>
