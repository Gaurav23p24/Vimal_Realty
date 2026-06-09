export const metadata = {
  title: 'About Us — Vimal Realty',
  description: 'Learn about Vimal Realty and our commercial real estate expertise.',
};

export default function AboutUsPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Company statement */}
      <section className="mb-16">
        <h1 className="text-4xl font-extrabold text-slate-900 mb-6">About Vimal Realty</h1>
        <p className="text-lg text-gray-600 leading-relaxed max-w-3xl">
          Vimal Realty is a commercial real estate firm specializing in connecting businesses with
          the right spaces to grow. We work with landlords, developers, and tenants across the
          United States to make commercial transactions straightforward, transparent, and efficient.
        </p>
        <p className="text-lg text-gray-600 leading-relaxed max-w-3xl mt-4">
          From single-tenant retail units to multi-floor office towers, our team brings hands-on
          market knowledge and a client-first approach to every engagement.
        </p>
      </section>

      {/* Focus areas */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-slate-900 mb-8">Our Focus Areas</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              title: 'Office',
              description:
                'From boutique suites to corporate campuses — we place businesses of all sizes in productive, professional environments.',
            },
            {
              title: 'Retail',
              description:
                'High-visibility storefronts and neighborhood retail centers with strong foot traffic and anchor tenants.',
            },
            {
              title: 'Industrial',
              description:
                'Warehousing, distribution, and light manufacturing facilities with the logistics infrastructure modern operations demand.',
            },
          ].map(({ title, description }) => (
            <div key={title} className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
              <h3 className="font-semibold text-slate-900 text-lg mb-3">{title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section className="bg-slate-900 text-white rounded-2xl p-10 text-center">
        <h2 className="text-2xl font-bold mb-4">Get in Touch</h2>
        <p className="text-slate-300 mb-8 max-w-xl mx-auto">
          Whether you are a tenant looking for space or an owner looking to lease — our team is
          ready to help. Reach out and let us know what you need.
        </p>
        <a
          href="mailto:info@vimalrealty.com"
          className="inline-block bg-blue-600 hover:bg-blue-500 text-white font-semibold px-8 py-3 rounded-lg transition-colors"
        >
          info@vimalrealty.com
        </a>
      </section>
    </div>
  );
}
