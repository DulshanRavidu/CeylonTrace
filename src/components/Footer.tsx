const Footer = () => {
  return (
    <>
      {/* Footer Section with App Store Buttons and Support */}
      <section className="bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* App Store Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            {/* App Store Button */}
            <a
              href="#"
              className="inline-flex items-center justify-center transition-transform hover:scale-105"
            >
              <img
                src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
                alt="Download on the App Store"
                className="h-18 w-auto"
              />
            </a>

            {/* Google Play Button */}
            <a
              href="#"
              className="inline-flex items-center justify-center transition-transform hover:scale-105"
            >
              <img
                src="https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png"
                alt="Get it on Google Play"
                className="h-24 w-auto"
              />
            </a>
          </div>

          {/* Support and Contact Buttons */}
          <div className="flex flex-col items-center justify-center gap-4">
            {/* Support Ceylon Scan Button */}
            <button className="inline-flex items-center space-x-2 bg-red-700 text-white px-6 py-3 rounded-full hover:bg-red-800 transition-colors">
              <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
              </svg>
              <span>Support Ceylon Scan</span>
            </button>

            {/* Contact Us Button */}
            <button className="inline-flex items-center space-x-2 bg-black text-white px-8 py-3 rounded-full hover:bg-gray-800 transition-colors font-medium shadow-lg hover:shadow-xl transform hover:scale-105">
              <svg className="w-4 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span>CONTACT US</span>
            </button>
          </div>
        </div>
      </section>

      <footer className="w-full py-6 px-4 bg-white border-t border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-2">
            <p className="text-sm text-gray-600">
              © 2025 Ceylon Trace XR Inc. All rights reserved.
            </p>
            <p className="text-sm text-gray-500 uppercase tracking-wide">
              MADEBYCEYLON
            </p>
          </div>
        </div>
      </footer>
    </>
  )
}

export default Footer