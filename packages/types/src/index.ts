export interface Property {
  id: string;
  title: string;
  location: string;
  price: number;
  type: 'office' | 'retail' | 'industrial' | 'mixed-use';
  sqft: number;
  available: boolean;
}

export interface ApiResponse<T> {
  data: T;
  meta?: {
    total?: number;
  };
  error?: string;
}
