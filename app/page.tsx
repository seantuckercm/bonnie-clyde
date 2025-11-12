
import { SignInButton, SignUpButton, SignedIn, SignedOut } from '@clerk/nextjs';
import { currentUser } from '@clerk/nextjs/server';
import Header from '@/components/Header';
import Link from 'next/link';

export default async function Home() {
  const user = await currentUser();

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-rose-50">
      <Header />
      
      {/* Hero Section */}
      <main className="pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="text-center">
            {/* Main Heading */}
            <h2 className="font-playfair text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
              Where Luxury Meets
              <span className="block bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Accessibility
              </span>
            </h2>
            
            {/* Subheading */}
            <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
              Rent premium fashion, designer accessories, and luxury services. 
              Experience elegance without the commitment.
            </p>

            {/* CTA Buttons */}
            <SignedOut>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <SignUpButton mode="modal">
                  <button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-4 rounded-full text-lg font-semibold shadow-2xl shadow-purple-500/30 transition-all duration-200 hover:shadow-purple-500/50 hover:scale-105">
                    Start Renting Today
                  </button>
                </SignUpButton>
                <SignInButton mode="modal">
                  <button className="bg-white hover:bg-gray-50 text-gray-900 px-8 py-4 rounded-full text-lg font-semibold shadow-xl border-2 border-gray-200 transition-all duration-200 hover:border-purple-300 hover:scale-105">
                    Sign In
                  </button>
                </SignInButton>
              </div>
            </SignedOut>

            <SignedIn>
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl p-8 max-w-2xl mx-auto border border-purple-100">
                <h3 className="text-3xl font-bold mb-4 text-gray-900">
                  Welcome back, {user?.firstName || 'there'}! ✨
                </h3>
                <p className="text-gray-600 mb-6 text-lg">
                  Ready to explore our curated collection of luxury rentals?
                </p>
                <Link 
                  href="/dashboard"
                  className="inline-block bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-4 rounded-full text-lg font-semibold shadow-xl shadow-purple-500/30 transition-all duration-200 hover:shadow-purple-500/50 hover:scale-105"
                >
                  Go to Dashboard
                </Link>
              </div>
            </SignedIn>
          </div>

          {/* Features Grid */}
          <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Designer Fashion",
                description: "Access haute couture and luxury brands for special occasions",
                icon: "👗"
              },
              {
                title: "Premium Services",
                description: "Expert stylists, photographers, and luxury experiences",
                icon: "💎"
              },
              {
                title: "Trusted Community",
                description: "Verified users, secure payments, and quality guarantees",
                icon: "🤝"
              }
            ].map((feature, index) => (
              <div 
                key={index}
                className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-purple-100 hover:shadow-xl transition-all duration-200 hover:scale-105"
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
