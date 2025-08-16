'use client'

import { useState, useEffect } from 'react'

// Product data for the mobile mockup
const products = [
  {
    id: 1,
    name: "Milk 2 Go Strawberry",
    company: "Agropur Dairy Cooperative",
    description: "Agropur is a Sri lankan dairy cooperative founded in 1938. It is one of the largest dairy processors in Srilanka and produces a wide range of dairy products, including the popular Milk 2 Go line.",
    price: "4.99",
    discount: "SAVE LKR50",
    colors: ["bg-blue-800", "bg-red-800", "bg-yellow-700"],
    textColors: ["bg-blue-700", "bg-red-700", "bg-yellow-600"],
    textColor: "text-blue-600"
  },
  {
    id: 2,
    name: "Tim Hortons Coffee",
    company: "Restaurant Brands International",
    description: "Tim Hortons is Sri lanka's largest quick-service restaurant chain, founded in 1964. Known for coffee, donuts, and Srilankan hospitality, it's an iconic part of Ceylon culture.",
    price: "12.99",
    discount: "SAVE LKR20",
    colors: ["bg-red-700", "bg-amber-600", "bg-orange-700"],
    textColors: ["bg-red-800", "bg-amber-700", "bg-orange-600"],
    textColor: "text-red-700"
  },
  {
    id: 3,
    name: "Ceylon Leaf Bacon",
    company: "Trace Leaf Foods",
    description: "Trace Leaf Foods is a leading consumer protein company, headquartered in colombo. Founded in 1927, it's one of sri lanka's largest food processing companies.",
    price: "8.49",
    discount: "SAVE LKR120",
    colors: ["bg-green-800", "bg-red-700", "bg-yellow-700"],
    textColors: ["bg-green-700", "bg-red-600", "bg-yellow-500"],
    textColor: "text-green-800"
  },
  {
    id: 4,
    name: "Presidents Choice Cola",
    company: "Loblaw Companies Limited",
    description: "President's Choice is Loblaw's premium private label brand, introduced in 1984. It offers high-quality products across various categories, proudly Srilankan-made.",
    price: "3.99",
    discount: "SAVE LKR60",
    colors: ["bg-blue-800", "bg-red-800", "bg-white"],
    textColors: ["bg-blue-900", "bg-red-800", "bg-gray-200"],
    textColor: "text-blue-800"
  },
  {
    id: 5,
    name: "Compliments Granola",
    company: "Sobeys Inc.",
    description: "Compliments is Sobeys' private label brand offering quality Canadian products. Sobeys has been serving Canadian families since 1907 with fresh, quality food.",
    price: "6.79",
    discount: "SAVE 80¢",
    colors: ["bg-orange-800", "bg-amber-700", "bg-yellow-500"],
    textColors: ["bg-orange-700", "bg-amber-600", "bg-yellow-400"],
    textColor: "text-orange-600"
  }
]

const PhoneMockup = () => {
  const [currentProduct, setCurrentProduct] = useState(0)
  const [scanningState, setScanningState] = useState('scanning') // 'scanning', 'analyzing', 'displaying'
  const [scanProgress, setScanProgress] = useState(0)

  // Professional scanning cycle effect
  useEffect(() => {
    const scanningCycle = () => {
      // Phase 1: Scanning (3 seconds)
      setScanningState('scanning')
      setScanProgress(0)
      
      // Progress animation during scanning
      const progressInterval = setInterval(() => {
        setScanProgress(prev => {
          if (prev >= 100) {
            clearInterval(progressInterval)
            return 100
          }
          return prev + 2
        })
      }, 60)

      setTimeout(() => {
        clearInterval(progressInterval)
        setScanningState('analyzing')
        
        // Phase 2: Analyzing (1.5 seconds)
        setTimeout(() => {
          setScanningState('displaying')
          
          // Phase 3: Displaying (4 seconds)
          setTimeout(() => {
            // Move to next product and restart cycle
            setCurrentProduct(prev => (prev + 1) % products.length)
            setScanProgress(0)
          }, 4000)
        }, 1500)
      }, 3000)
    }

    // Start the cycle
    scanningCycle()
    
    // Set up recurring cycle
    const cycleInterval = setInterval(scanningCycle, 8500) // Total cycle: 8.5 seconds

    return () => {
      clearInterval(cycleInterval)
    }
  }, [])

  const currentProd = products[currentProduct]

  return (
    <div className="flex justify-center lg:justify-end">
      <div className="relative">
        {/* iPhone 15 Pro Max Frame */}
        <div className="relative w-[375px] h-[812px] bg-gray-900 rounded-[60px] p-1 shadow-2xl ring-1 ring-gray-800">
          {/* Camera Module */}
          <div className="absolute top-2 left-6 w-24 h-8 bg-gray-800 rounded-full flex items-center justify-center">
            <div className="flex space-x-2">
              <div className="w-3 h-3 bg-gray-700 rounded-full"></div>
              <div className="w-3 h-3 bg-gray-700 rounded-full"></div>
              <div className="w-3 h-3 bg-gray-700 rounded-full"></div>
            </div>
          </div>
          
          {/* Side Buttons */}
          <div className="absolute left-0 top-32 w-1 h-8 bg-gray-800 rounded-r"></div>
          <div className="absolute left-0 top-44 w-1 h-12 bg-gray-800 rounded-r"></div>
          <div className="absolute left-0 top-60 w-1 h-12 bg-gray-800 rounded-r"></div>
          <div className="absolute right-0 top-40 w-1 h-20 bg-gray-800 rounded-l"></div>

          {/* Screen */}
          <div className="relative w-full h-full bg-black rounded-[55px] overflow-hidden">
            {/* Dynamic Island */}
            <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-32 h-7 bg-black rounded-full z-10 border border-gray-800"></div>
            
            {/* Status Bar */}
            <div className="relative bg-black text-white px-8 py-3 pt-8">
              <div className="flex justify-between items-center text-sm font-medium">
                <span className="text-white">9:41</span>
                <div className="flex items-center space-x-1">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M2 17h20v2H2zm1.15-4.05L4 11l1.15-1.95c.12-.19.35-.19.47 0L7 11l-1.15 1.95c-.12.19-.35.19-.47 0zM17 11l1.15-1.95c.12-.19.35-.19.47 0L20 11l-1.15 1.95c-.12.19-.35.19-.47 0L17 11zM8.5 11l1.15-1.95c.12-.19.35-.19.47 0L11.5 11l-1.15 1.95c-.12.19-.35.19-.47 0L8.5 11zM13.5 11l1.15-1.95c.12-.19.35-.19.47 0L16.5 11l-1.15 1.95c-.12.19-.35.19-.47 0L13.5 11z"/>
                  </svg>
                  <span className="text-xs">5G</span>
                  <div className="flex space-x-0.5">
                    <div className="w-1 h-1 bg-white rounded-full"></div>
                    <div className="w-1 h-1 bg-white rounded-full"></div>
                    <div className="w-1 h-1 bg-white rounded-full"></div>
                  </div>
                  <svg className="w-6 h-3" fill="currentColor" viewBox="0 0 24 12">
                    <rect x="2" y="3" width="18" height="6" rx="2" fill="none" stroke="currentColor" strokeWidth="1"/>
                    <rect x="4" y="4" width="14" height="4" rx="1" fill="currentColor"/>
                    <rect x="21" y="5" width="1" height="2" rx="0.5" fill="currentColor"/>
                  </svg>
                </div>
              </div>
            </div>

            {/* Main App Content */}
            <div className="relative flex-1 bg-gradient-to-br from-slate-50 to-slate-100 overflow-hidden">
              {/* App Header */}
              <div className="bg-white shadow-sm border-b border-gray-100">
                <div className="flex items-center justify-between px-6 py-4">
                  <button className="text-gray-700">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                  </button>
                  <h2 className="text-xl font-bold text-gray-900">Ceylon Scan</h2>
                  <button className="text-gray-700">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Content Area with Professional Scanning Process */}
              <div className="relative h-full p-4">
                {/* Scanning Phase */}
                {scanningState === 'scanning' && (
                  <div className="flex flex-col items-center justify-center h-full space-y-8">
                    {/* Scanning Animation */}
                    <div className="relative w-80 h-80">
                      {/* Outer scanning ring */}
                      <div className="absolute inset-0 border-4 border-blue-200 rounded-full animate-ping"></div>
                      <div className="absolute inset-4 border-4 border-blue-400 rounded-full animate-pulse"></div>
                      <div className="absolute inset-8 border-4 border-blue-600 rounded-full animate-spin"></div>
                      
                      {/* Center scanning area */}
                      <div className="absolute inset-16 bg-gradient-to-br from-blue-50 to-blue-100 rounded-full flex items-center justify-center">
                        <div className="text-center">
                          <div className="w-16 h-16 bg-blue-600 rounded-2xl mb-4 mx-auto flex items-center justify-center">
                            <svg className="w-8 h-8 text-white animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                          </div>
                          <p className="text-blue-800 font-semibold">Scanning Product...</p>
                        </div>
                      </div>

                      {/* Rotating scanner lines */}
                      <div className="absolute inset-0">
                        <div className="absolute top-1/2 left-1/2 w-full h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent transform -translate-x-1/2 -translate-y-1/2 animate-spin"></div>
                        <div className="absolute top-1/2 left-1/2 w-full h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent transform -translate-x-1/2 -translate-y-1/2 animate-spin" style={{animationDirection: 'reverse', animationDuration: '3s'}}></div>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full max-w-xs">
                      <div className="flex justify-between text-sm text-gray-600 mb-2">
                        <span>Scanning Progress</span>
                        <span>{scanProgress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3">
                        <div 
                          className="bg-gradient-to-r from-blue-500 to-cyan-500 h-3 rounded-full transition-all duration-300 ease-out"
                          style={{ width: `${scanProgress}%` }}
                        ></div>
                      </div>
                    </div>

                    {/* Status Text */}
                    <div className="text-center">
                      <p className="text-lg font-semibold text-gray-800">Detecting Product</p>
                      <p className="text-sm text-gray-600 mt-1">Please hold your device steady...</p>
                    </div>
                  </div>
                )}

                {/* Analyzing Phase */}
                {scanningState === 'analyzing' && (
                  <div className="flex flex-col items-center justify-center h-full space-y-6">
                    <div className="relative">
                      {/* Pulsing analysis indicator */}
                      <div className="w-32 h-32 bg-gradient-to-br from-green-600 to-blue-500 rounded-full flex items-center justify-center animate-pulse">
                        <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                        </svg>
                      </div>
                      {/* Professional spinning analysis rings */}
                      <div className="absolute inset-0 border-2 border-slate-300 rounded-full animate-spin opacity-60" style={{borderTopColor: '#3b82f6', animationDuration: '2s'}}></div>
                      <div className="absolute inset-3 border-2 border-slate-200 rounded-full animate-spin opacity-40" style={{borderTopColor: '#6366f1', animationDirection: 'reverse', animationDuration: '3s'}}></div>
                      <div className="absolute inset-6 border border-slate-100 rounded-full animate-spin opacity-30" style={{borderTopColor: '#8b5cf6', animationDuration: '4s'}}></div>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <svg className="w-6 h-6 text-slate-600" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM21 17a2 2 0 11-4 0 2 2 0 014 0zM7 12.5a5.5 5.5 0 1111 0v-.5a6 6 0 00-6-6 6 6 0 00-6 6v.5z"/>
                        </svg>
                      </div>
                    </div>

                    <div className="text-center space-y-2">
                      <h3 className="text-xl font-bold text-gray-800">Analyzing Product</h3>
                      <p className="text-gray-600">Processing product information...</p>
                      <div className="flex items-center justify-center space-x-1 mt-4">
                        <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                        <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Displaying Phase - Product Details */}
                {scanningState === 'displaying' && (
                  <div className="space-y-4 animate-fadeIn">
                    {/* Product Card */}
                    <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 transform transition-all duration-500 scale-100">
                      {/* Hero Image Section */}
                      <div className="relative h-56 bg-gradient-to-br from-gray-900 via-gray-800 to-black">
                        {/* Price Badge */}
                        <div className="absolute top-4 right-4 bg-gradient-to-r from-amber-400 to-yellow-500 text-black px-3 py-2 rounded-xl shadow-lg animate-pulse">
                          <div className="text-xs font-bold">SPECIAL</div>
                          <div className="text-lg font-black">${currentProd.price}</div>
                          <div className="text-[10px] opacity-80">{currentProd.discount}</div>
                        </div>

                        {/* Success indicator */}
                        <div className="absolute top-4 left-4 flex items-center space-x-2 bg-green-700/90 backdrop-blur-md rounded-full px-3 py-2">
                          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span className="text-xs text-white font-semibold">Verified</span>
                        </div>

                        {/* Product Display */}
                        <div className="flex justify-center items-center h-full space-x-3 p-6">
                          {currentProd.colors.map((color, i) => (
                            <div key={i} className="relative transform scale-110 rotate-3 transition-all duration-700">
                              <div className={`w-16 h-24 ${color} rounded-2xl relative shadow-2xl border-2 border-white/20 backdrop-blur-sm`}>
                                <div className={`absolute top-3 left-1/2 transform -translate-x-1/2 w-12 h-16 ${currentProd.textColors[i]} rounded-lg border border-white/30`}></div>
                                <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center">
                                  <div className="w-2 h-2 bg-white rounded-full"></div>
                                </div>
                                <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 text-white text-[7px] text-center font-bold tracking-wider">
                                  <div>PREMIUM</div>
                                  <div>SCAN</div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Product Information */}
                      <div className="p-6 space-y-4">
                        <div>
                          <h3 className="text-xl font-bold text-gray-900 mb-1">{currentProd.name}</h3>
                          <p className={`text-sm font-semibold ${currentProd.textColor} mb-3`}>{currentProd.company}</p>
                          <p className="text-sm text-gray-600 leading-relaxed">
                            {currentProd.description}
                          </p>
                        </div>

                        {/* Details Grid */}
                        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100">
                          <div className="space-y-2">
                            <span className="text-xs text-gray-500 uppercase tracking-wide">Parent Company</span>
                            <span className="text-sm font-semibold text-gray-900 block">{currentProd.company}</span>
                          </div>
                          <div className="space-y-2">
                            <span className="text-xs text-gray-500 uppercase tracking-wide">Origin</span>
                            <span className="text-sm font-semibold text-gray-900 flex items-center">
                              SriLankan
                            </span>
                          </div>
                        </div>

                        {/* Trust Score */}
                        <div className="bg-gradient-to-r from-white to-emerald-50 rounded-xl p-4 border border-white">
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-semibold text-black">Trust Score</span>
                            <div className="flex items-center space-x-1">
                              <div className="flex space-x-0.5">
                                {[1,2,3,4,5].map((star) => (
                                  <svg key={star} className="w-4 h-4 text-yellow-600 fill-current" viewBox="0 0 24 24">
                                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                                  </svg>
                                ))}
                              </div>
                              <span className="text-sm font-bold text-black">95%</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Progress Indicator */}
                    <div className="flex justify-center space-x-2">
                      {products.map((_, i) => (
                        <div
                          key={i}
                          className={`transition-all duration-300 ${
                            i === currentProduct 
                              ? 'w-8 h-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full shadow-lg' 
                              : 'w-3 h-3 bg-gray-300 rounded-full'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Home Indicator */}
            <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-white rounded-full opacity-60"></div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PhoneMockup