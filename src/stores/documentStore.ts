import { defineStore } from "pinia";
import { ref, computed, watch } from "vue";
import type { Document } from "@/types/document";
import { DocumentApi } from "@/api/documentApi";

export const useDocumentStore = defineStore("document", () => {
  const documents = ref<Document[]>([]);
  const selectedDocument = ref<Document | null>(null);
  const isLoading = ref(false);
  const error = ref<string | null>(null);
  const searchQuery = ref("");
  const searchId = ref<number | null>(null);

  const filteredDocuments = computed(() => {
    if (!searchQuery.value) return documents.value;
    const query = searchQuery.value.toLowerCase();
    return documents.value.filter(
      (doc) =>
        doc.name.toLowerCase().includes(query) || doc.id.toString().includes(searchQuery.value)
    );
  });

  const fetchDocuments = async () => {
    isLoading.value = true;
    error.value = null;
    try {
      const fetchedDocuments = await DocumentApi.getDocuments();
      documents.value = fetchedDocuments;
    } catch (err) {
      error.value = "Ошибка при загрузке документов";
      console.error("Error fetching documents:", err);
    } finally {
      isLoading.value = false;
    }
  };

  const searchDocumentById = async (rawId: string | number | null | undefined) => {
    if (rawId === null || rawId === undefined || rawId === "") {
      documents.value = [];
      selectedDocument.value = null;
      return;
    }

    const id = typeof rawId === "number" ? rawId : Number.parseInt(String(rawId).trim(), 10);

    if (!Number.isFinite(id) || id <= 0) {
      error.value = "Некорректный ID. Введите положительное число.";
      documents.value = [];
      selectedDocument.value = null;
      return;
    }

    isLoading.value = true;
    error.value = null;

    try {
      const doc = await DocumentApi.getDocumentById(id);
      documents.value = [doc];
      selectedDocument.value = doc;
    } catch (err) {
      documents.value = [];
      selectedDocument.value = null;
      error.value = `Ошибка при поиске: ${
        err instanceof Error ? err.message : "Неизвестная ошибка"
      }`;
      console.error("Error searching by id:", err);
    } finally {
      isLoading.value = false;
    }
  };

  const selectDocument = async (document: Document) => {
    isLoading.value = true;
    error.value = null;
    try {
      await new Promise((resolve) => setTimeout(resolve, 300));
      selectedDocument.value = document;
    } catch (err) {
      error.value = "Ошибка при выборе документа";
      console.error("Error selecting document:", err);
    } finally {
      isLoading.value = false;
    }
  };

  const clearSelection = () => {
    selectedDocument.value = null;
  };

  const setSearchQuery = (query: string) => {
    searchQuery.value = query;
  };

  const downloadDocument = async (documentId: number) => {
    try {
      const doc = documents.value.find((d) => d.id === documentId);
      if (!doc) {
        error.value = "Документ не найден";
        return;
      }

      const textContent = `Название: ${doc.name}
Размер: ${doc.size}
Описание: ${doc.description}
${doc.image ? `URL изображения: ${doc.image}` : ""}`;

      const blob = new Blob([textContent], { type: "text/plain;charset=utf-8" });

      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${doc.name}.txt`;

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      window.URL.revokeObjectURL(url);
    } catch (err) {
      error.value = "Ошибка при скачивании документа";
      console.error("Error downloading document:", err);
    }
  };

  const deleteDocument = async (documentId: number) => {
    try {
      await DocumentApi.deleteDocument(documentId);
      documents.value = documents.value.filter((doc) => doc.id !== documentId);
      if (selectedDocument.value?.id === documentId) {
        selectedDocument.value = null;
      }
    } catch (err) {
      error.value = "Ошибка при удалении документа";
      console.error("Error deleting document:", err);
    }
  };

  let searchTimer: number | null = null;

  const clearSearchTimer = () => {
    if (searchTimer) {
      window.clearTimeout(searchTimer);
      searchTimer = null;
    }
  };

  watch(searchId, (val) => {
    clearSearchTimer();

    if (val == null || Number.isNaN(val)) {
      return;
    }

    searchTimer = window.setTimeout(() => {
      searchDocumentById(val);
    }, 500);
  });

  watch(searchQuery, (newQuery) => {
    if (newQuery === "" || newQuery == null) {
      clearSearchTimer();
      searchId.value = null;
      error.value = null;
    }
  });

  const clearSearch = () => {
    clearSearchTimer();
    searchId.value = null;
    searchQuery.value = "";
    error.value = null;
  };

  return {
    documents,
    selectedDocument,
    isLoading,
    error,
    searchQuery,
    searchId,

    filteredDocuments,

    fetchDocuments,
    searchDocumentById,
    selectDocument,
    clearSelection,
    setSearchQuery,
    clearSearch,
    downloadDocument,
    deleteDocument,
  };
});
