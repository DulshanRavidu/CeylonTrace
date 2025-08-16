const WhyUseCeylonScanSection = () => {
  return (
    <section className="bg-gray-50 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Why Use Ceylon Scan?
          </h2>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
          {/* Benefit 1 */}
          <div className="group cursor-pointer">
            <div className="bg-gray-100 rounded-xl p-10 text-center transition-all duration-300 ease-in-out transform group-hover:-translate-y-3 group-hover:shadow-xl border border-gray-200 group-hover:border-gray-300">
              <div className="mb-8">
                <div className="w-16 h-16 bg-gradient-to-br from-red-600 to-red-700 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform shadow-xl">
                  <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-red-600 mb-4">
                Support Sri Lankan Businesses
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Shop smarter by choosing products made and owned by Sri Lankans.
              </p>
            </div>
          </div>

          {/* Benefit 2 */}
          <div className="group cursor-pointer">
            <div className="bg-gray-100 rounded-xl p-10 text-center transition-all duration-300 ease-in-out transform group-hover:-translate-y-3 group-hover:shadow-xl border border-gray-200 group-hover:border-gray-300">
              <div className="mb-8">
                <div className="w-16 h-16 bg-gradient-to-br from-red-600 to-red-700 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform shadow-xl">
                  <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-red-600 mb-4">
                Transparency at Your Fingertips
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Know where your money goes and make informed decisions.
              </p>
            </div>
          </div>

          {/* Benefit 3 */}
          <div className="group cursor-pointer">
            <div className="bg-gray-100 rounded-xl p-10 text-center transition-all duration-300 ease-in-out transform group-hover:-translate-y-3 group-hover:shadow-xl border border-gray-200 group-hover:border-gray-300">
              <div className="mb-8">
                <div className="w-16 h-16 bg-gradient-to-br from-red-600 to-red-700 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform shadow-xl">
                  <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-red-600 mb-4">
                Sri Lankan Bilingual Support
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Proudly available in English and Sinhala for all Sri Lankan shoppers.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default WhyUseCeylonScanSection