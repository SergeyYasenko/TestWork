<script setup lang="ts">
interface Props {
  size?: "small" | "medium" | "large";
  message?: string;
}

const props = withDefaults(defineProps<Props>(), {
  size: "medium",
  message: "Загрузка...",
});
</script>

<template>
  <div class="loading-spinner" :class="`loading-spinner--${size}`">
    <div class="spinner">
      <div class="spinner-circle"></div>
    </div>
    <p v-if="message" class="loading-message">{{ message }}</p>
  </div>
</template>

<style lang="scss" scoped>
.loading-spinner {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  color: #666;
}

.loading-spinner--small {
  padding: 1rem;

  .spinner {
    width: 24px;
    height: 24px;
  }

  .loading-message {
    font-size: 0.875rem;
    margin-top: 0.5rem;
  }
}

.loading-spinner--medium {
  padding: 2rem;

  .spinner {
    width: 40px;
    height: 40px;
  }

  .loading-message {
    font-size: 1rem;
    margin-top: 1rem;
  }
}

.loading-spinner--large {
  padding: 3rem;

  .spinner {
    width: 60px;
    height: 60px;
  }

  .loading-message {
    font-size: 1.125rem;
    margin-top: 1.5rem;
  }
}

.spinner {
  position: relative;
  border-radius: 50%;
  border: 3px solid #f3f3f3;
  border-top: 3px solid #007bff;
  animation: spin 1s linear infinite;
}

.spinner-circle {
  position: absolute;
  top: -3px;
  left: -3px;
  right: -3px;
  bottom: -3px;
  border-radius: 50%;
  border: 3px solid transparent;
  border-top: 3px solid #007bff;
  animation: spin 1.5s linear infinite reverse;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

.loading-message {
  margin: 0;
  font-weight: 500;
  text-align: center;
}
</style>
