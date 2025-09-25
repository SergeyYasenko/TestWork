<script setup lang="ts">
import { watch } from "vue";
import { useRoute } from "vue-router";
import { useDocumentStore } from "@/stores/documentStore";

interface Props {
  id?: number;
}

defineProps<Props>();
const route = useRoute();
const documentStore = useDocumentStore();

watch(
  () => route.params.id,
  async (documentId) => {
    if (documentId && typeof documentId === "string") {
      const numericId = parseInt(documentId, 10);
      if (!isNaN(numericId)) {
        const document = documentStore.documents.find((doc) => doc.id === numericId);
        if (document) {
          await documentStore.selectDocument(document);
        }
      }
    } else {
      documentStore.clearSelection();
    }
  },
  { immediate: true }
);

watch(
  () => documentStore.selectedDocument,
  (selectedDocument) => {
    if (selectedDocument) {
      const currentId = route.params.id;
      if (currentId !== selectedDocument.id.toString()) {
        window.history.replaceState(null, "", `/document/${selectedDocument.id}`);
      }
    } else if (route.params.id) {
      window.history.replaceState(null, "", "/");
    }
  }
);
</script>

<template>
  <div class="home-view"></div>
</template>

<style lang="scss" scoped>
.home-view {
  width: 100%;
  height: 100%;
}
</style>
