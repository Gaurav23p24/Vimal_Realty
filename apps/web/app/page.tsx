import Link from 'next/link';

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-slate-900 text-white py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-extrabold tracking-tight leading-tight mb-6">
            Commercial Real Estate,<br />Done Right.
          </h1>
          <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
            Vimal Realty connects businesses with premium office, retail, industrial, and mixed-use
            spaces across the United States.
          </p>
          <Link
            href="/properties"
            className="inline-block bg-blue-600 hover:bg-blue-500 text-white font-semibold text-lg px-8 py-4 rounded-lg transition-colors"
          >
            Browse Properties
          </Link>
        </div>
      </section>

      {/* Value propositions */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-900 text-center mb-12">Why Vimal Realty?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Verified Listings',
                description:
                  'Every property is personally verified by our team for accuracy in pricing, square footage, and availability.',
              },
              {
                title: 'Commercial Expertise',
                description:
                  'Decades of combined experience across office, retail, industrial, and mixed-use asset classes.',
              },
              {
                title: 'Market Data',
                description:
                  'Up-to-date pricing and market intelligence so you make informed decisions, not guesses.',
              },
            ].map(({ title, description }) => (
              <div key={title} className="bg-gray-50 rounded-xl p-6 border border-gray-100">
                <h3 className="font-semibold text-slate-900 text-lg mb-3">{title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Teaser */}
      <section className="py-20 px-4 bg-blue-50 border-y border-blue-100">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">
            Ready to find your next location?
          </h2>
          <p className="text-gray-600 mb-8">
            Browse our full inventory of available commercial spaces — from urban storefronts to
            large-format industrial facilities.
          </p>
          <Link
            href="/properties"
            className="inline-block border-2 border-blue-700 text-blue-700 hover:bg-blue-700 hover:text-white font-semibold px-6 py-3 rounded-lg transition-colors"
          >
            View All Properties
          </Link>
        </div>
      </section>
    </div>
  );
}
