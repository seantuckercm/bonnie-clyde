
import { auth, currentUser } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import Header from '@/components/Header';

export default async function Dashboard() {
  const { userId } = await auth();
  
  if (!userId) {
    redirect('/');
  }

  const user = await currentUser();

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-rose-50">
      <Header />
      
      <main className="pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Welcome Section */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl p-8 mb-8 border border-purple-100">
            <h1 className="font-playfair text-4xl font-bold text-gray-900 mb-4">
              Welcome, {user?.firstName || 'User'}! ✨
            </h1>
            <p className="text-gray-600 text-lg">
              Your personalized luxury rental experience starts here.
            </p>
          </div>

          {/* Dashboard Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Browse Items",
                description: "Explore our curated collection of luxury rentals",
                icon: "🔍",
                href: "/browse"
              },
              {
                title: "My Rentals",
                description: "View your active and past rentals",
                icon: "📦",
                href: "/rentals"
              },
              {
                title: "List an Item",
                description: "Share your luxury items with the community",
                icon: "➕",
                href: "/list"
              },
              {
                title: "Messages",
                description: "Chat with renters and owners",
                icon: "💬",
                href: "/messages"
              },
              {
                title: "Favorites",
                description: "Items you've saved for later",
                icon: "❤️",
                href: "/favorites"
              },
              {
                title: "Profile",
                description: "Manage your account and preferences",
                icon: "👤",
                href: "/profile"
              }
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white/60 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-purple-100 hover:shadow-xl transition-all duration-200 hover:scale-105 cursor-pointer group"
              >
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-200">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* Quick Stats */}
          <div className="mt-8 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl shadow-2xl p-8 text-white">
            <h2 className="font-playfair text-3xl font-bold mb-6">Your Stats</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <div className="text-4xl font-bold mb-2">0</div>
                <div className="text-purple-100">Active Rentals</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <div className="text-4xl font-bold mb-2">0</div>
                <div className="text-purple-100">Items Listed</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <div className="text-4xl font-bold mb-2">0</div>
                <div className="text-purple-100">Reviews</div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
