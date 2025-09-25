<script setup lang="ts">
import { useDocumentStore } from "@/stores/documentStore";

interface Props {
  message: string;
  onRetry?: () => void;
}

const props = defineProps<Props>();
const documentStore = useDocumentStore();

const handleRetry = () => {
  documentStore.clearSearch();
  props.onRetry?.();
};
</script>

<template>
  <div class="error-message">
    <p class="error-text">{{ message }}</p>
    <button v-if="onRetry" class="retry-button" @click="handleRetry">Попробовать снова</button>
  </div>
</template>

<style lang="scss" scoped>
.error-message {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  text-align: center;
  color: #dc3545;
}

.error-icon {
  margin-bottom: 1rem;
  opacity: 0.8;
}

.error-text {
  font-size: 1rem;
  font-weight: 500;
  margin: 0 0 1rem 0;
  max-width: 400px;
  line-height: 1.5;
}

.retry-button {
  padding: 0.5rem 1rem;
  background: #dc3545;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s ease;

  &:hover {
    background: #c82333;
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 3px rgba(220, 53, 69, 0.25);
  }
}
</style>
