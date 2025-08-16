import Image from 'next/image'

const ContributorsSection = () => {
  return (
    <section className="bg-gray-50 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Contributors
          </h2>
        </div>

        {/* Contributors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Contributor 1 */}
          <div className="group cursor-pointer">
            <div className="bg-white rounded-2xl p-6 text-center transition-all duration-300 ease-in-out transform group-hover:-translate-y-2 shadow-lg border border-gray-200 group-hover:shadow-xl">
              {/* Profile Image */}
              <div className="mb-6">
                <div className="w-full h-68 mx-auto rounded-lg overflow-hidden">
                  <Image
                    src="/img1.png"
                    alt="Ravidu Dilshan"
                    width={400}
                    height={300}
                    className="w-full h-full object-cover"
                    style={{ objectFit: 'cover', objectPosition: 'center' }}
                  />
                </div>
                {/* Location Label */}
                <div className="mt-4 text-left">
                  <span className="text-blue-400 text-sm font-normal italic">University of Moratuwa</span>
                </div>
              </div>

              {/* Contributor Info */}
              <div className="text-left space-y-0">
                <h3 className="text-xl font-bold text-black tracking-tight" style={{ fontFamily: 'system-ui, -apple-system, sans-serif'  }}>
                  Ravidu Dilshan
                </h3>
                <p className="text-gray-400 text-sm font-light tracking-wide">
                  Undergraduate in UoM
                </p>
              </div>
            </div>
          </div>

          {/* Contributor 2 */}
          <div className="group cursor-pointer">
            <div className="bg-white rounded-2xl p-6 text-center transition-all duration-300 ease-in-out transform group-hover:-translate-y-2 shadow-lg border border-gray-200 group-hover:shadow-xl">
              {/* Profile Image */}
              <div className="mb-6">
                <div className="w-full h-68 mx-auto rounded-lg overflow-hidden">
                  <Image
                    src="/img2.png"
                    alt="Kaveen Ambegoda"
                    width={400}
                    height={300}
                    className="w-full h-full object-cover"
                    style={{ objectFit: 'cover', objectPosition: 'center' }}
                  />
                </div>
                {/* Location Label */}
                <div className="mt-4 text-left">
                  <span className="text-blue-400 text-sm font-normal italic">University of Moratuwa</span>
                </div>
              </div>

              {/* Contributor Info */}
              <div className="text-left space-y-0">
                <h3 className="text-xl font-bold text-black tracking-tight" style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
                  Kaveen Ambegoda
                </h3>
                <p className="text-gray-400 text-sm font-light tracking-wide">
                  Undergraduate in UoM
                </p>
              </div>
            </div>
          </div>

          {/* Contributor 3 */}
          <div className="group cursor-pointer">
            <div className="bg-white rounded-2xl p-6 text-center transition-all duration-300 ease-in-out transform group-hover:-translate-y-2 shadow-lg border border-gray-200 group-hover:shadow-xl">
              {/* Profile Image */}
              <div className="mb-6">
                <div className="w-full h-68 mx-auto rounded-lg overflow-hidden">
                  <Image
                    src="/img3.jpg"
                    alt="Dulshan Induwara"
                    width={400}
                    height={300}
                    className="w-full h-full object-cover"
                    style={{ objectFit: 'cover', objectPosition: 'center' }}
                  />
                </div>
                {/* Location Label */}
                <div className="mt-4 text-left">
                  <span className="text-blue-400 text-sm font-normal italic">University of Moratuwa</span>
                </div>
              </div>

              {/* Contributor Info */}
              <div className="text-left space-y-0">
                <h3 className="text-xl font-bold text-black tracking-tight" style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
                  Dulshan Induwara
                </h3>
                <p className="text-gray-400 text-sm font-light tracking-wide">
                  Undergraduate in UoM
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContributorsSection