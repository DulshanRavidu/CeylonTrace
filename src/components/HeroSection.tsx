'use client';

import { useRouter } from 'next/navigation';

const HeroSection = () => {
  const router = useRouter();

  const handleSupportClick = () => {
    router.push('/donate');
  };

  return (
    <div className="space-y-8">
      <div className="space-y-6">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
          The Easiest Way to Shop
          <br />
          <span className="text-gray-800">Ceylon</span>
        </h1>
        
        <p className="text-lg text-gray-600 max-w-lg">
          Scan any product and find out if it truly supports Sri Lankan 
          businesses. CeylonTrace Scan makes it easy.
        </p>
      </div>

      {/* App Store and Google Play Buttons */}
      <div className="flex flex-col sm:flex-row gap-4">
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

      {/* Support Button */}
      <button 
        onClick={handleSupportClick}
        className="inline-flex items-center space-x-2 bg-red-700 text-white px-6 py-3 rounded-full hover:bg-red-800 transition-colors"
      >
        <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
        <span>Support Ceylon Scan</span>
      </button>
    </div>
  )
}

export default HeroSection