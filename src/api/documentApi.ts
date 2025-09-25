import type { Document, DocumentSearchParams } from "@/types/document";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "https://test-app-csm.up.railway.app";

export class DocumentApi {
  static async getDocuments(params?: DocumentSearchParams): Promise<Document[]> {
    const searchParams = new URLSearchParams();

    if (params?.query) {
      searchParams.append("search", params.query);
    }
    if (params?.limit) {
      searchParams.append("limit", params.limit.toString());
    }
    if (params?.offset) {
      searchParams.append("offset", params.offset.toString());
    }

    const response = await fetch(`${API_BASE_URL}/user/docs?${searchParams}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(
        `Failed to fetch documents: ${response.status} ${response.statusText} - ${errorText}`
      );
    }

    const data = await response.json();
    return data;
  }

  static async searchDocuments(query: string): Promise<Document[]> {
    const response = await fetch(
      `${API_BASE_URL}/user/docs/search?q=${encodeURIComponent(query)}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Search failed: ${response.status} ${response.statusText} - ${errorText}`);
    }

    const data = await response.json();
    return data;
  }

  static async getDocumentById(id: number): Promise<Document> {
    const response = await fetch(`${API_BASE_URL}/user/docs/${id}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch document: ${response.statusText}`);
    }

    const data = await response.json();
    return data;
  }

  static async downloadDocument(id: number): Promise<Blob> {
    const response = await fetch(`${API_BASE_URL}/user/docs/${id}/download`, {
      method: "GET",
      headers: {},
    });

    if (!response.ok) {
      throw new Error(`Failed to download document: ${response.statusText}`);
    }

    return response.blob();
  }

  static async deleteDocument(id: number): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/user/docs/${id}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to delete document: ${response.statusText}`);
    }
  }

  static async uploadDocument(file: File): Promise<Document> {
    const formData = new FormData();
    formData.append("file", file);

    const response = await fetch(`${API_BASE_URL}/user/docs`, {
      method: "POST",
      headers: {},
      body: formData,
    });

    if (!response.ok) {
      throw new Error(`Failed to upload document: ${response.statusText}`);
    }

    const data = await response.json();
    return data;
  }
}
