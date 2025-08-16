import Image from 'next/image'

const Header = () => {
  return (
    <header className="bg-white shadow-sm">
      <div className="min-w-7xl mx-auto px-4 sm:px-6 lg:px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Image
              src="/Frame 1 (2).png"
              alt="Logo"
              width={150}
              height={10}
              className="h-10 w-auto"
            />
          </div>
          
          {/* Get App Button */}
          <button className="bg-black text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-800 transition-colors ">
            GET APP
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header