import type { Property } from '@repo/types';

const typeBadgeColors: Record<Property['type'], string> = {
  office: 'bg-blue-100 text-blue-800',
  retail: 'bg-green-100 text-green-800',
  industrial: 'bg-orange-100 text-orange-800',
  'mixed-use': 'bg-purple-100 text-purple-800',
};

const typeLabels: Record<Property['type'], string> = {
  office: 'Office',
  retail: 'Retail',
  industrial: 'Industrial',
  'mixed-use': 'Mixed-Use',
};

function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(price);
}

function formatSqft(sqft: number): string {
  return new Intl.NumberFormat('en-US').format(sqft);
}

interface PropertyCardProps {
  property: Property;
}

export default function PropertyCard({ property }: PropertyCardProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow p-6 flex flex-col gap-4">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-semibold text-slate-900 text-lg leading-snug">{property.title}</h3>
        <span
          className={`shrink-0 text-xs font-medium px-2.5 py-1 rounded-full ${typeBadgeColors[property.type]}`}
        >
          {typeLabels[property.type]}
        </span>
      </div>

      <div className="flex items-center gap-1.5 text-sm text-gray-500">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
        {property.location}
      </div>

      <div className="flex items-center justify-between text-sm text-gray-600 border-t border-gray-100 pt-4">
        <span>{formatSqft(property.sqft)} sq ft</span>
        <span className="text-slate-900 font-bold text-base">{formatPrice(property.price)}</span>
      </div>

      <div className="flex items-center gap-2">
        <span
          className={`w-2 h-2 rounded-full ${property.available ? 'bg-green-500' : 'bg-red-400'}`}
        />
        <span className={`text-xs font-medium ${property.available ? 'text-green-700' : 'text-red-600'}`}>
          {property.available ? 'Available' : 'Unavailable'}
        </span>
      </div>
    </div>
  );
}
