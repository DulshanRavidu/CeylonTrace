const HowItWorksSection = () => {
  return (
    <section className="bg-gray-50 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            How It Works
          </h2>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Step 1 */}
          <div className="group cursor-pointer">
            <div className="bg-gray-100 rounded-xl p-8 text-center transition-all duration-300 group-hover:shadow-lg border border-gray-100 group-hover:border-gray-50">
              <div className="text-center group">
                <div className="relative mb-8">
                  <div className="w-10 h-10 bg-red-800 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6 group-hover:bg-red-700 transition-colors shadow-lg">
                    1
                  </div>
                  <div className="absolute top-10 left-1/2 transform -translate-x-1/2 w-16 h-16 bg-red-100 rounded-full -z-10 group-hover:scale-110 transition-transform"></div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  Scan Any Product
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed max-w-xs mx-auto">
                  Use your camera to capture the product name and details.
                </p>
              </div>
            </div>
          </div>

          {/* Step 2 */}
          <div className="group cursor-pointer">
            <div className="bg-gray-100 rounded-xl p-8 text-center transition-all duration-300 group-hover:shadow-lg border border-gray-100 group-hover:border-gray-50">
              <div className="text-center group">
                <div className="relative mb-8">
                  <div className="w-10 h-10 bg-red-800 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6 group-hover:bg-red-700 transition-colors shadow-lg">
                    2
                  </div>
                  <div className="absolute top-10 left-1/2 transform -translate-x-1/2 w-16 h-16 bg-red-100 rounded-full -z-10 group-hover:scale-110 transition-transform"></div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  Discover Alternatives
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed max-w-xs mx-auto">
                  If a product isn&apos;t fully SriLankan, we&apos;ll suggest local alternatives.
                </p>
              </div>
            </div>
          </div>

          {/* Step 3 */}
          <div className="group cursor-pointer">
            <div className="bg-gray-100 rounded-xl p-8 text-center transition-all duration-300 group-hover:shadow-lg border border-gray-100 group-hover:border-gray-50">
              <div className="text-center group">
                <div className="relative mb-8">
                  <div className="w-10 h-10 bg-red-800 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6 group-hover:bg-red-700 transition-colors shadow-lg">
                    3
                  </div>
                  <div className="absolute top-10 left-1/2 transform -translate-x-1/2 w-16 h-16 bg-red-100 rounded-full -z-10 group-hover:scale-110 transition-transform"></div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  Tariff Insights
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed max-w-xs mx-auto">
                  Learn if imported products include tariffs or special taxes.
                </p>
              </div>
            </div>
          </div>

          {/* Step 4 */}
          <div className="group cursor-pointer">
            <div className="bg-gray-100 rounded-xl p-8 text-center transition-all duration-300 group-hover:shadow-lg border border-gray-100 group-hover:border-gray-50">
              <div className="text-center group">
                <div className="relative mb-8">
                  <div className="w-10 h-10 bg-red-800 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6 group-hover:bg-red-700 transition-colors shadow-lg">
                    4
                  </div>
                  <div className="absolute top-10 left-1/2 transform -translate-x-1/2 w-16 h-16 bg-red-100 rounded-full -z-10 group-hover:scale-110 transition-transform"></div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  Learn Brand History
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed max-w-xs mx-auto">
                  View key company events to see how brands evolve.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HowItWorksSection