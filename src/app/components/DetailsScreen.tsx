import { ArrowLeft, MapPin, Map } from "lucide-react";
import { useNavigate, useParams } from "react-router";
import { destinations } from "../data/destinations";
import { Badge } from "./ui/badge";

export function DetailsScreen() {
  const navigate = useNavigate();
  const { id } = useParams();
  const destination = destinations.find((d) => d.id === Number(id));

  if (!destination) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl text-gray-900 mb-2">Destination not found</h2>
          <button
            onClick={() => navigate("/")}
            className="text-[#10b981] hover:underline"
          >
            Return to home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50">
      {/* Hero Image with Back Button */}
      <div className="relative h-[28rem] overflow-hidden">
        <img
          src={destination.image}
          alt={destination.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
        {/* Back Button */}
        <button
          onClick={() => navigate("/")}
          className="absolute top-8 left-6 w-12 h-12 bg-white/95 backdrop-blur-md rounded-2xl flex items-center justify-center shadow-2xl hover:bg-white transition-all hover:scale-110 border border-white/20"
        >
          <ArrowLeft className="w-5 h-5 text-gray-900" />
        </button>
      </div>

      {/* Content */}
      <div className="px-6 py-8 -mt-20 relative z-10">
        {/* Title Card */}
        <div className="bg-white/95 backdrop-blur-sm rounded-[2rem] shadow-2xl p-7 mb-6 border border-gray-100/50">
          <h1 className="text-4xl text-gray-900 mb-5 font-semibold leading-tight">{destination.name}</h1>

          {/* Location */}
          <div className="flex items-center gap-3 mb-5">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-50 to-emerald-100 flex items-center justify-center shadow-sm">
              <MapPin className="w-5 h-5 text-[#059669]" />
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wide">Location</p>
              <p className="text-base font-medium text-gray-900">{destination.district}</p>
            </div>
          </div>

          {/* Category Badge */}
          <Badge className="bg-gradient-to-r from-[#10b981] via-[#059669] to-[#047857] text-white border-none px-6 py-2.5 shadow-lg rounded-2xl">
            {destination.category}
          </Badge>
        </div>

        {/* Description */}
        <div className="bg-white/95 backdrop-blur-sm rounded-[2rem] shadow-xl p-7 mb-6 border border-gray-100/50">
          <h2 className="text-xl text-gray-900 mb-4 font-semibold">About this place</h2>
          <p className="text-gray-700 leading-relaxed text-base">
            {destination.description}
          </p>
        </div>

        {/* View on Map Button */}
        <button className="w-full bg-gradient-to-r from-[#10b981] via-[#059669] to-[#047857] text-white py-6 rounded-[2rem] flex items-center justify-center gap-3 hover:shadow-2xl hover:shadow-emerald-500/30 transition-all shadow-xl hover:scale-105 font-medium">
          <Map className="w-6 h-6" />
          <span className="text-lg">View on Map</span>
        </button>
      </div>
    </div>
  );
}