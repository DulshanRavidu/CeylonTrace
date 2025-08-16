'use client'

import Header from '@/components/Header'
import HeroSection from '@/components/HeroSection'
import PhoneMockup from '@/components/PhoneMockup'
import HowItWorksSection from '@/components/HowItWorksSection'
import WhyUseCeylonScanSection from '@/components/WhyUseCeylonScanSection'
import MobilePhoneCarousel from '@/components/MobilePhoneCarousel'
import ContributorsSection from '@/components/ContributorsSection'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <Header />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content - Hero Section */}
          <HeroSection />

          {/* Right Content - Professional iPhone 15 Pro Max Mockup with Professional Scanning */}
          <PhoneMockup />
        </div>
      </main>

      {/* How It Works Section */}
      <HowItWorksSection />

      {/* Why Use Ceylon Scan Section */}
      <WhyUseCeylonScanSection />

      {/* Enhanced CSS Animations for Premium Mobile Experience */}
      <style jsx>{`
        @keyframes scan {
          0% { 
            top: 20%; 
            opacity: 1;
            box-shadow: 0 0 20px rgba(34, 211, 238, 0.6);
          }
          25% {
            top: 35%;
            opacity: 0.9;
            box-shadow: 0 0 30px rgba(34, 211, 238, 0.8);
          }
          50% { 
            top: 50%; 
            opacity: 0.8;
            box-shadow: 0 0 40px rgba(34, 211, 238, 1);
          }
          75% {
            top: 65%;
            opacity: 0.6;
            box-shadow: 0 0 30px rgba(34, 211, 238, 0.8);
          }
          100% { 
            top: 80%; 
            opacity: 0;
            box-shadow: 0 0 20px rgba(34, 211, 238, 0.4);
          }
        }
        
        @keyframes pulse-glow {
          0%, 100% {
            box-shadow: 0 0 5px rgba(34, 197, 94, 0.4);
          }
          50% {
            box-shadow: 0 0 20px rgba(34, 197, 94, 0.8);
          }
        }
      `}</style>

      {/* Horizontal Scrolling Mobile Phones Section */}
      <MobilePhoneCarousel />

      {/* Contributors Section */}
      <ContributorsSection />

      {/* Footer */}
      <Footer />
    </div>
  )
}