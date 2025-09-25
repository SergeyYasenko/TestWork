export interface Document {
  id: number;
  name: string;
  size: string;
  description: string;
  image?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface DocumentSearchParams {
  query?: string;
  limit?: number;
  offset?: number;
}

export interface DocumentState {
  documents: Document[];
  selectedDocument: Document | null;
  isLoading: boolean;
  error: string | null;
  searchQuery: string;
}
