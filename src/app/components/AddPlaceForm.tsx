import { ArrowLeft, Upload, Loader2 } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router";
import { projectId, publicAnonKey } from "/utils/supabase/info";

const categories = ["Waterfalls", "Temples", "Beaches", "Mountains", "Wildlife", "Historical Sites"];

export function AddPlaceForm() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    district: "",
    category: "Waterfalls",
    description: "",
    imageUrl: "",
    isHiddenGem: false,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-4e697efb/submissions`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${publicAnonKey}`,
          },
          body: JSON.stringify({
            ...formData,
            status: "pending",
            submittedAt: new Date().toISOString(),
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to submit place");
      }

      alert("Place submitted successfully! It will be reviewed by an admin.");
      navigate("/");
    } catch (error) {
      console.error("Error submitting place:", error);
      alert("Failed to submit place. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#10b981] via-[#059669] to-[#047857] text-white px-6 pt-8 pb-8">
        <button
          onClick={() => navigate("/")}
          className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-4 hover:bg-white/30 transition-all"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-3xl font-semibold">Add a Place</h1>
        <p className="text-white/90 mt-2">Share a hidden gem with the community</p>
      </div>

      {/* Form */}
      <div className="px-6 py-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Place Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Place Name *
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 focus:border-emerald-500 focus:outline-none transition-all"
              placeholder="e.g., Bambarakanda Falls"
            />
          </div>

          {/* District */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              District *
            </label>
            <input
              type="text"
              required
              value={formData.district}
              onChange={(e) => setFormData({ ...formData, district: e.target.value })}
              className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 focus:border-emerald-500 focus:outline-none transition-all"
              placeholder="e.g., Badulla"
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Category *
            </label>
            <select
              required
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 focus:border-emerald-500 focus:outline-none transition-all bg-white"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Image URL */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Image URL *
            </label>
            <div className="relative">
              <Upload className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="url"
                required
                value={formData.imageUrl}
                onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                className="w-full pl-12 pr-4 py-3 rounded-2xl border-2 border-gray-200 focus:border-emerald-500 focus:outline-none transition-all"
                placeholder="https://example.com/image.jpg"
              />
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Paste a URL to an image of the place
            </p>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description *
            </label>
            <textarea
              required
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={5}
              className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 focus:border-emerald-500 focus:outline-none transition-all resize-none"
              placeholder="Describe this place and what makes it special..."
            />
          </div>

          {/* Hidden Gem Checkbox */}
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="hiddenGem"
              checked={formData.isHiddenGem}
              onChange={(e) => setFormData({ ...formData, isHiddenGem: e.target.checked })}
              className="w-5 h-5 rounded border-gray-300 text-emerald-600 focus:ring-emerald-500"
            />
            <label htmlFor="hiddenGem" className="text-sm font-medium text-gray-700">
              Mark as Hidden Gem
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-gradient-to-r from-[#10b981] to-[#059669] text-white py-4 rounded-full font-medium hover:shadow-xl hover:scale-105 transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Submitting...
              </>
            ) : (
              "Submit for Review"
            )}
          </button>

          <p className="text-center text-sm text-gray-500">
            Your submission will be reviewed by an admin before being published.
          </p>
        </form>
      </div>
    </div>
  );
}