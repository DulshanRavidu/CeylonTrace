'use client'

const MobilePhoneCarousel = () => {
  return (
    <>
      {/* Horizontal Scrolling Mobile Phones Section */}
<section className="py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
  <div className="max-w-7xl mx-auto">
    {/* Section Header */}
    

    {/* Scrolling Phones Container */}
    <div className="relative">
      {/* Gradient Overlays */}
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-gray-900 to-transparent z-10"></div>
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-gray-900 to-transparent z-10"></div>
      
      {/* Scrolling Container */}
      <div className="flex animate-scroll-phones space-x-8">
        {/* Phone 1 - Scanning State */}
        <div className="flex-shrink-0">
          <div className="relative w-[280px] h-[600px] bg-gray-800 rounded-[50px] p-1 shadow-2xl ring-1 ring-gray-700">
            {/* Camera Module */}
            <div className="absolute top-2 left-6 w-20 h-6 bg-gray-700 rounded-full flex items-center justify-center">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
                <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
                <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
              </div>
            </div>
            
            {/* Screen */}
            <div className="relative w-full h-full bg-black rounded-[45px] overflow-hidden">
              {/* Dynamic Island */}
              <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-24 h-5 bg-black rounded-full z-10 border border-gray-700"></div>
              
              {/* Status Bar */}
              <div className="relative bg-black text-white px-6 py-2 pt-6">
                <div className="flex justify-between items-center text-xs font-medium">
                  <span className="text-white">9:41</span>
                  <div className="flex items-center space-x-1">
                    <span className="text-xs">5G</span>
                    <div className="w-4 h-2 border border-white rounded-sm">
                      <div className="w-3 h-1 bg-white rounded-sm m-0.5"></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* App Content - Scanning */}
              <div className="relative flex-1 bg-gradient-to-br from-slate-50 to-slate-100 h-full">
                {/* Header */}
                <div className="bg-white shadow-sm border-b border-gray-100 px-4 py-3">
                  <h2 className="text-lg font-bold text-gray-900 text-center">Ceylon Scan</h2>
                </div>
                
                {/* Scanning Content */}
                <div className="flex flex-col items-center justify-center h-4/5 space-y-6 p-4">
                  {/* Scanning Animation */}
                  <div className="relative w-40 h-40">
                    <div className="absolute inset-0 border-4 border-blue-200 rounded-full animate-ping"></div>
                    <div className="absolute inset-2 border-4 border-blue-400 rounded-full animate-pulse"></div>
                    <div className="absolute inset-4 border-4 border-blue-600 rounded-full animate-spin"></div>
                    <div className="absolute inset-8 bg-gradient-to-br from-blue-50 to-blue-100 rounded-full flex items-center justify-center">
                      <svg className="w-8 h-8 text-blue-600 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-semibold text-gray-800">Scanning Product...</p>
                    <p className="text-sm text-gray-600">Hold steady</p>
                  </div>
                </div>
              </div>

              {/* Home Indicator */}
              <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-white rounded-full opacity-60"></div>
            </div>
          </div>
        </div>

        {/* Phone 2 - Product Results */}
        <div className="flex-shrink-0">
          <div className="relative w-[280px] h-[600px] bg-gray-800 rounded-[50px] p-1 shadow-2xl ring-1 ring-gray-700">
            {/* Camera Module */}
            <div className="absolute top-2 left-6 w-20 h-6 bg-gray-700 rounded-full flex items-center justify-center">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
                <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
                <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
              </div>
            </div>
            
            {/* Screen */}
            <div className="relative w-full h-full bg-black rounded-[45px] overflow-hidden">
              {/* Dynamic Island */}
              <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-24 h-5 bg-black rounded-full z-10 border border-gray-700"></div>
              
              {/* Status Bar */}
              <div className="relative bg-black text-white px-6 py-2 pt-6">
                <div className="flex justify-between items-center text-xs font-medium">
                  <span className="text-white">9:41</span>
                  <div className="flex items-center space-x-1">
                    <span className="text-xs">5G</span>
                    <div className="w-4 h-2 border border-white rounded-sm">
                      <div className="w-3 h-1 bg-white rounded-sm m-0.5"></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* App Content - Results */}
              <div className="relative flex-1 bg-gradient-to-br from-slate-50 to-slate-100 h-full">
                {/* Header */}
                <div className="bg-white shadow-sm border-b border-gray-100 px-4 py-3">
                  <h2 className="text-lg font-bold text-gray-900 text-center">Results</h2>
                </div>
                
                {/* Product Card */}
                <div className="p-4">
                  <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                    {/* Product Image Area */}
                    <div className="relative h-32 bg-gradient-to-br from-red-800 to-red-900 flex items-center justify-center">
                      <div className="absolute top-2 right-2 bg-blue-900 text-white px-2 py-1 rounded-full text-xs font-bold">
                        Sri Lankan ✓
                      </div>
                      <div className="w-12 h-16 bg-red-600 rounded-lg shadow-lg"></div>
                    </div>
                    
                    {/* Product Info */}
                    <div className="p-4">
                      <h3 className="font-bold text-gray-900 text-sm mb-1">Ceylon Tea Premium</h3>
                      <p className="text-xs text-red-600 font-semibold mb-2">Ceylon Tea Company</p>
                      <div className="flex justify-between items-center">
                        <span className="text-lg font-bold text-gray-900">LKR 450</span>
                        <div className="flex items-center space-x-1">
                          {[1,2,3,4,5].map((star) => (
                            <svg key={star} className="w-3 h-3 text-yellow-500 fill-current" viewBox="0 0 24 24">
                              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                            </svg>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Home Indicator */}
              <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-white rounded-full opacity-60"></div>
            </div>
          </div>
        </div>

        {/* Phone 3 - Alternatives */}
        <div className="flex-shrink-0">
          <div className="relative w-[280px] h-[600px] bg-gray-800 rounded-[50px] p-1 shadow-2xl ring-1 ring-gray-700">
            {/* Camera Module */}
            <div className="absolute top-2 left-6 w-20 h-6 bg-gray-700 rounded-full flex items-center justify-center">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
                <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
                <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
              </div>
            </div>
            
            {/* Screen */}
            <div className="relative w-full h-full bg-black rounded-[45px] overflow-hidden">
              {/* Dynamic Island */}
              <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-24 h-5 bg-black rounded-full z-10 border border-gray-700"></div>
              
              {/* Status Bar */}
              <div className="relative bg-black text-white px-6 py-2 pt-6">
                <div className="flex justify-between items-center text-xs font-medium">
                  <span className="text-white">9:41</span>
                  <div className="flex items-center space-x-1">
                    <span className="text-xs">5G</span>
                    <div className="w-4 h-2 border border-white rounded-sm">
                      <div className="w-3 h-1 bg-white rounded-sm m-0.5"></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* App Content - Alternatives */}
              <div className="relative flex-1 bg-gradient-to-br from-slate-50 to-slate-100 h-full">
                {/* Header */}
                <div className="bg-white shadow-sm border-b border-gray-100 px-4 py-3">
                  <h2 className="text-lg font-bold text-gray-900 text-center">Sri Lankan Alternatives</h2>
                </div>
                
                {/* Alternatives List */}
                <div className="p-4 space-y-3">
                  <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-100">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-10 bg-green-900 rounded"></div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-sm text-gray-900">Mlesna Tea</h4>
                        <p className="text-xs text-green-900">100% Sri Lankan</p>
                      </div>
                      <span className="text-sm font-bold">LKR 380</span>
                    </div>
                  </div>
                  
                  <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-100">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-10 bg-blue-900 rounded"></div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-sm text-gray-900">Dilmah Tea</h4>
                        <p className="text-xs text-green-900">100% Sri Lankan</p>
                      </div>
                      <span className="text-sm font-bold">LKR 420</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Home Indicator */}
              <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-white rounded-full opacity-60"></div>
            </div>
          </div>
        </div>

        {/* Phone 4 - Company Info */}
        <div className="flex-shrink-0">
          <div className="relative w-[280px] h-[600px] bg-gray-800 rounded-[50px] p-1 shadow-2xl ring-1 ring-gray-700">
            {/* Camera Module */}
            <div className="absolute top-2 left-6 w-20 h-6 bg-gray-700 rounded-full flex items-center justify-center">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
                <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
                <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
              </div>
            </div>
            
            {/* Screen */}
            <div className="relative w-full h-full bg-black rounded-[45px] overflow-hidden">
              {/* Dynamic Island */}
              <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-24 h-5 bg-black rounded-full z-10 border border-gray-700"></div>
              
              {/* Status Bar */}
              <div className="relative bg-black text-white px-6 py-2 pt-6">
                <div className="flex justify-between items-center text-xs font-medium">
                  <span className="text-white">9:41</span>
                  <div className="flex items-center space-x-1">
                    <span className="text-xs">5G</span>
                    <div className="w-4 h-2 border border-white rounded-sm">
                      <div className="w-3 h-1 bg-white rounded-sm m-0.5"></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* App Content - Company History */}
              <div className="relative flex-1 bg-gradient-to-br from-slate-50 to-slate-100 h-full">
                {/* Header */}
                <div className="bg-white shadow-sm border-b border-gray-100 px-4 py-3">
                  <h2 className="text-lg font-bold text-gray-900 text-center">Company History</h2>
                </div>
                
                {/* Company Info */}
                <div className="p-4">
                  <div className="bg-white rounded-xl shadow-lg p-4">
                    <div className="text-center mb-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-red-600 to-red-900 rounded-full mx-auto mb-3 flex items-center justify-center">
                        <span className="text-white font-bold text-lg">CT</span>
                      </div>
                      <h3 className="font-bold text-gray-900">Ceylon Tea Company</h3>
                      <p className="text-sm text-gray-600">Est. 1867</p>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-green-900 rounded-full"></div>
                        <span className="text-xs text-gray-700">Founded in Colombo</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-green-900 rounded-full"></div>
                        <span className="text-xs text-gray-700">100% Sri Lankan owned</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-green-900 rounded-full"></div>
                        <span className="text-xs text-gray-700">Exports to 50+ countries</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Home Indicator */}
              <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-white rounded-full opacity-60"></div>
            </div>
          </div>
        </div>

        {/* Phone 5 - Camera View */}
        <div className="flex-shrink-0">
          <div className="relative w-[280px] h-[600px] bg-gray-800 rounded-[50px] p-1 shadow-2xl ring-1 ring-gray-700">
            {/* Camera Module */}
            <div className="absolute top-2 left-6 w-20 h-6 bg-gray-700 rounded-full flex items-center justify-center">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
                <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
                <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
              </div>
            </div>
            
            {/* Screen */}
            <div className="relative w-full h-full bg-black rounded-[45px] overflow-hidden">
              {/* Dynamic Island */}
              <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-24 h-5 bg-black rounded-full z-10 border border-gray-700"></div>
              
              {/* Status Bar */}
              <div className="relative bg-black text-white px-6 py-2 pt-6">
                <div className="flex justify-between items-center text-xs font-medium">
                  <span className="text-white">9:41</span>
                  <div className="flex items-center space-x-1">
                    <span className="text-xs">5G</span>
                    <div className="w-4 h-2 border border-white rounded-sm">
                      <div className="w-3 h-1 bg-white rounded-sm m-0.5"></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* App Content - Camera */}
              <div className="relative flex-1 bg-gray-800 h-full">
                {/* Header */}
                <div className="bg-black/50 backdrop-blur-sm px-4 py-3">
                  <h2 className="text-lg font-bold text-white text-center">Capture Product</h2>
                </div>
                
                {/* Camera View */}
                <div className="relative h-full bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center">
                  {/* Scanning Frame */}
                  <div className="relative w-48 h-48 border-4 border-white/30 rounded-lg">
                    <div className="absolute top-0 left-0 w-8 h-8 border-l-4 border-t-4 border-red-500 rounded-tl"></div>
                    <div className="absolute top-0 right-0 w-8 h-8 border-r-4 border-t-4 border-red-500 rounded-tr"></div>
                    <div className="absolute bottom-0 left-0 w-8 h-8 border-l-4 border-b-4 border-red-500 rounded-bl"></div>
                    <div className="absolute bottom-0 right-0 w-8 h-8 border-r-4 border-b-4 border-red-500 rounded-br"></div>
                    
                    {/* Center Focus */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                    </div>
                    
                    {/* Scanning Line */}
                    <div className="absolute inset-0 overflow-hidden rounded-lg">
                      <div className="absolute w-full h-1 bg-gradient-to-r from-transparent via-red-500 to-transparent animate-scan-line"></div>
                    </div>
                  </div>
                  
                  {/* Instructions */}
                  <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 text-center">
                    <p className="text-white text-sm mb-2">Position product in frame</p>
                    <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto">
                      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              {/* Home Indicator */}
              <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-white rounded-full opacity-60"></div>
            </div>
          </div>
        </div>

        {/* Duplicate phones for seamless loop */}
        {/* Phone 1 - Duplicate */}
        <div className="flex-shrink-0">
          <div className="relative w-[280px] h-[600px] bg-gray-800 rounded-[50px] p-1 shadow-2xl ring-1 ring-gray-700">
            {/* Camera Module */}
            <div className="absolute top-2 left-6 w-20 h-6 bg-gray-700 rounded-full flex items-center justify-center">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
                <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
                <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
              </div>
            </div>
            
            {/* Screen */}
            <div className="relative w-full h-full bg-black rounded-[45px] overflow-hidden">
              {/* Dynamic Island */}
              <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-24 h-5 bg-black rounded-full z-10 border border-gray-700"></div>
              
              {/* Status Bar */}
              <div className="relative bg-black text-white px-6 py-2 pt-6">
                <div className="flex justify-between items-center text-xs font-medium">
                  <span className="text-white">9:41</span>
                  <div className="flex items-center space-x-1">
                    <span className="text-xs">5G</span>
                    <div className="w-4 h-2 border border-white rounded-sm">
                      <div className="w-3 h-1 bg-white rounded-sm m-0.5"></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* App Content - Scanning */}
              <div className="relative flex-1 bg-gradient-to-br from-slate-50 to-slate-100 h-full">
                {/* Header */}
                <div className="bg-white shadow-sm border-b border-gray-100 px-4 py-3">
                  <h2 className="text-lg font-bold text-gray-900 text-center">Ceylon Scan</h2>
                </div>
                
                {/* Scanning Content */}
                <div className="flex flex-col items-center justify-center h-4/5 space-y-6 p-4">
                  {/* Scanning Animation */}
                  <div className="relative w-40 h-40">
                    <div className="absolute inset-0 border-4 border-blue-200 rounded-full animate-ping"></div>
                    <div className="absolute inset-2 border-4 border-blue-400 rounded-full animate-pulse"></div>
                    <div className="absolute inset-4 border-4 border-blue-600 rounded-full animate-spin"></div>
                    <div className="absolute inset-8 bg-gradient-to-br from-blue-50 to-blue-100 rounded-full flex items-center justify-center">
                      <svg className="w-8 h-8 text-blue-600 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-semibold text-gray-800">Scanning Product...</p>
                    <p className="text-sm text-gray-600">Hold steady</p>
                  </div>
                </div>
              </div>

              {/* Home Indicator */}
              <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-white rounded-full opacity-60"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

{/* Add these CSS animations to  existing style section */}
<style jsx>{`
  @keyframes scroll-phones {
    0% {
      transform: translateX(0);
    }
    100% {
      transform: translateX(-50%);
    }
  }
  
  @keyframes scan-line {
    0% {
      top: 0;
      opacity: 1;
    }
    50% {
      opacity: 0.8;
    }
    100% {
      top: 100%;
      opacity: 0;
    }
  }
  
  .animate-scroll-phones {
    animation: scroll-phones 25s linear infinite;
  }
  
  .animate-scan-line {
    animation: scan-line 2s ease-in-out infinite;
  }
`}</style>

    </>
  )
}

export default MobilePhoneCarousel
                      