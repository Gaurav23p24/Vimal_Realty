import { getProperties } from '@/lib/api';
import PropertyCard from '@/components/PropertyCard';

export const metadata = {
  title: 'Properties — Vimal Realty',
  description: 'Browse available commercial properties.',
};

export default async function PropertiesPage() {
  const properties = await getProperties();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-extrabold text-slate-900 mb-2">Properties</h1>
        <p className="text-gray-500">{properties.length} listings available</p>
      </div>

      {/* Filter bar — visual placeholder */}
      <div className="flex flex-wrap gap-3 mb-10 p-4 bg-white rounded-xl border border-gray-200 shadow-sm">
        <span className="text-sm font-medium text-gray-700 self-center mr-2">Filter by:</span>
        {(['All', 'Office', 'Retail', 'Industrial', 'Mixed-Use'] as const).map((label) => (
          <button
            key={label}
            className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-colors ${
              label === 'All'
                ? 'bg-slate-900 text-white border-slate-900'
                : 'border-gray-300 text-gray-600 hover:border-slate-400'
            }`}
            disabled
          >
            {label}
          </button>
        ))}
        <button
          className="ml-auto px-4 py-1.5 rounded-full text-sm font-medium border border-gray-300 text-gray-600 hover:border-slate-400 transition-colors"
          disabled
        >
          Available only
        </button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {properties.map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </div>
    </div>
  );
}
