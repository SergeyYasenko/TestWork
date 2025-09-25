<script setup lang="ts"></script>

<template>
  <header class="app-header">
    <div class="header-content">
      <h1 class="app-title">MyApp</h1>
      <div class="user-info">
        <span class="username">Username</span>
      </div>
    </div>
  </header>
</template>

<style lang="scss" scoped>
.app-header {
  background: #fff;
  border-bottom: 1px solid #e0e0e0;
  padding: 1rem 2rem;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.app-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: #333;
  margin: 0;
}

.user-info {
  display: flex;
  align-items: center;
}

.username {
  font-size: 1rem;
  color: #666;
  font-weight: 500;
}

@media (max-width: 768px) {
  .app-header {
    padding: 1rem;
  }

  .app-title {
    font-size: 1.25rem;
  }

  .username {
    font-size: 0.9rem;
  }
}
</style>
