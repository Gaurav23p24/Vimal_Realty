import type { ApiResponse, Property } from '@repo/types';

export async function getProperties(): Promise<Property[]> {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;
  if (!apiUrl) {
    throw new Error('NEXT_PUBLIC_API_URL is not defined');
  }

  const res = await fetch(`${apiUrl}/api/v1/properties`, { cache: 'no-store' });

  if (!res.ok) {
    throw new Error(`Failed to fetch properties: ${res.status} ${res.statusText}`);
  }

  const json: ApiResponse<Property[]> = await res.json();
  return json.data;
}
