import { Search, MapPin, Star, Sparkles, Plus } from "lucide-react";
import { useState, useEffect } from "react";
import { Link } from "react-router";
import { destinations } from "../data/destinations";
import { Badge } from "./ui/badge";

const backgroundImages = [
  "https://images.unsplash.com/photo-1643883276945-ca185200c7b0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcmklMjBsYW5rYSUyMExhbmRzY2FwZSUyMHNjZW5pY3xlbnwxfHx8fDE3NzQ1MTg0MjZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
  "https://images.unsplash.com/photo-1559038300-07cb5d6c3d27?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcmklMjBsYW5rYSUyMHRlYSUyMHBsYW50YXRpb24lMjBtb3VudGFpbnN8ZW58MXx8fHwxNzc0NTExMzE1fDA&ixlib=rb-4.1.0&q=80&w=1080",
  "https://images.unsplash.com/photo-1715431789881-c0dd73542e18?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcmklMjBsYW5rYSUyMGJlYWNoJTIwY29hc3R8ZW58MXx8fHwxNzc0NTE4NDI3fDA&ixlib=rb-4.1.0&q=80&w=1080",
  "https://images.unsplash.com/photo-1642866575552-9dcade23f139?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcmklMjBsYW5rYSUyMHRlbXBsZSUyMGFuY2llbnR8ZW58MXx8fHwxNzc0NTE4NDI3fDA&ixlib=rb-4.1.0&q=80&w=1080",
  "https://images.unsplash.com/photo-1586871741977-f0ea2b051d05?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcmklMjBsYW5rYSUyMG5hdHVyZSUyMHdhdGVyZmFsbHxlbnwxfHx8fDE3NzQ1MTg0Mjh8MA&ixlib=rb-4.1.0&q=80&w=1080",
];

const categories = ["All", "Waterfalls", "Temples", "Beaches", "Mountains", "Wildlife"];

export function HomeScreen() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % backgroundImages.length);
    }, 5000); // Change image every 5 seconds

    return () => clearInterval(interval);
  }, []);

  const filteredDestinations = destinations.filter((dest) => {
    const matchesCategory =
      selectedCategory === "All" || dest.category === selectedCategory;
    const matchesSearch =
      dest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dest.district.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50 pb-8">
      {/* Header with Background Slideshow */}
      <div className="relative bg-gradient-to-br from-[#10b981] via-[#059669] to-[#047857] text-white px-6 pt-20 pb-12 overflow-hidden">
        {/* Background Slideshow */}
        <div className="absolute inset-0">
          {backgroundImages.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentImageIndex ? "opacity-100" : "opacity-0"
              }`}
            >
              <img
                src={image}
                alt={`Sri Lanka ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
          {/* Dark overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#10b981]/90 via-[#059669]/85 to-[#047857]/90"></div>
        </div>

        {/* Decorative circles */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-32 translate-x-32 z-10"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full blur-3xl translate-y-24 -translate-x-24 z-10"></div>
        
        <div className="relative z-20">
          <h1 className="text-5xl text-center mb-3 tracking-tight font-semibold drop-shadow-lg">
            Discover Sri Lanka
          </h1>
          <p className="text-center text-white/95 text-base mb-10 max-w-xs mx-auto drop-shadow-md">
            Explore hidden gems and breathtaking destinations
          </p>

          {/* Search Bar */}
          <div className="relative max-w-md mx-auto">
            <div className="absolute inset-0 bg-white/20 rounded-3xl blur-xl"></div>
            <div className="relative flex items-center">
              <Search className="absolute left-5 text-gray-400 w-5 h-5 z-10" />
              <input
                type="text"
                placeholder="Search destinations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-14 pr-5 py-5 rounded-3xl text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-white/30 shadow-2xl backdrop-blur-sm bg-white/95 transition-all"
              />
            </div>
          </div>
        </div>

        {/* Slideshow indicator dots */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2 z-20">
          {backgroundImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImageIndex(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentImageIndex
                  ? "bg-white w-8"
                  : "bg-white/50 hover:bg-white/75"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Categories */}
      <div className="px-6 py-8 -mt-6 relative z-20">
        <div className="overflow-x-auto pb-2 scrollbar-hide">
          <div className="flex gap-3 min-w-max">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-7 py-3.5 rounded-full whitespace-nowrap transition-all duration-300 text-sm font-medium ${
                  selectedCategory === category
                    ? "bg-gradient-to-r from-[#10b981] to-[#059669] text-white shadow-lg shadow-emerald-500/30 scale-105"
                    : "bg-white text-gray-700 hover:bg-gray-50 border-2 border-gray-100 hover:border-emerald-200"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Destinations List */}
      <div className="px-6 space-y-6 pb-24">
        {filteredDestinations.length === 0 ? (
          <div className="text-center py-20 text-gray-500">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-gray-400" />
            </div>
            <p className="text-lg">No destinations found</p>
          </div>
        ) : (
          filteredDestinations.map((destination) => (
            <Link
              key={destination.id}
              to={`/destination/${destination.id}`}
              className="block group"
            >
              <div className="bg-white rounded-[2rem] overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 border border-gray-100/50 group-hover:scale-[1.03] group-hover:border-emerald-100">
                {/* Image */}
                <div className="relative h-72 overflow-hidden">
                  <img
                    src={destination.image}
                    alt={destination.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500"></div>
                  {destination.isHiddenGem && (
                    <div className="absolute top-5 right-5">
                      <Badge className="bg-gradient-to-r from-[#10b981] via-[#059669] to-[#047857] text-white border-none px-4 py-2.5 shadow-xl backdrop-blur-sm rounded-2xl">
                        <Sparkles className="w-3.5 h-3.5 mr-1.5" />
                        Hidden Gem
                      </Badge>
                    </div>
                  )}
                  
                  {/* Title overlay on image */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <h3 className="text-2xl mb-2 drop-shadow-lg">
                      {destination.name}
                    </h3>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 pt-4">
                  <div className="flex items-center text-gray-600 gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-50 to-emerald-100 flex items-center justify-center shadow-sm">
                      <MapPin className="w-4.5 h-4.5 text-[#059669]" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-wide">Location</p>
                      <p className="text-sm font-medium text-gray-900">{destination.district}</p>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))
        )}
      </div>

      {/* Floating Add Place Button */}
      <Link
        to="/add-place"
        className="fixed bottom-6 right-6 w-16 h-16 bg-gradient-to-r from-[#10b981] to-[#059669] text-white rounded-full shadow-2xl hover:shadow-emerald-500/50 hover:scale-110 transition-all flex items-center justify-center z-30"
      >
        <Plus className="w-7 h-7" />
      </Link>

      {/* Footer with Admin Link */}
      <div className="px-6 py-8 text-center border-t border-gray-200">
        <Link
          to="/admin/login"
          className="text-sm text-gray-500 hover:text-emerald-600 transition-colors underline"
        >
          Admin Login
        </Link>
      </div>
    </div>
  );
}