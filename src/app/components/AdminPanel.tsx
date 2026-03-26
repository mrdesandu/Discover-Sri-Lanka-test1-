import { ArrowLeft, Check, X, Loader2, Sparkles, LogOut } from "lucide-react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { projectId, publicAnonKey } from "/utils/supabase/info";
import { Badge } from "./ui/badge";

interface Submission {
  id: string;
  name: string;
  district: string;
  category: string;
  description: string;
  imageUrl: string;
  isHiddenGem: boolean;
  status: "pending" | "approved" | "rejected";
  submittedAt: string;
}

export function AdminPanel() {
  const navigate = useNavigate();
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [processingId, setProcessingId] = useState<string | null>(null);

  useEffect(() => {
    fetchSubmissions();
  }, []);

  const fetchSubmissions = async () => {
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-4e697efb/submissions`,
        {
          headers: {
            Authorization: `Bearer ${publicAnonKey}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error("Failed to fetch submissions");
      }

      const data = await response.json();
      setSubmissions(data.submissions || []);
    } catch (error) {
      console.error("Error fetching submissions:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleApprove = async (submissionId: string) => {
    setProcessingId(submissionId);
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-4e697efb/submissions/${submissionId}/approve`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${publicAnonKey}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error("Failed to approve submission");
      }

      await fetchSubmissions();
      alert("Submission approved successfully!");
    } catch (error) {
      console.error("Error approving submission:", error);
      alert("Failed to approve submission");
    } finally {
      setProcessingId(null);
    }
  };

  const handleReject = async (submissionId: string) => {
    setProcessingId(submissionId);
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-4e697efb/submissions/${submissionId}/reject`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${publicAnonKey}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error("Failed to reject submission");
      }

      await fetchSubmissions();
      alert("Submission rejected");
    } catch (error) {
      console.error("Error rejecting submission:", error);
      alert("Failed to reject submission");
    } finally {
      setProcessingId(null);
    }
  };

  const handleLogout = async () => {
    const token = localStorage.getItem("adminToken");
    
    try {
      await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-4e697efb/admin/logout`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${publicAnonKey}`,
            "X-Admin-Token": token || "",
          },
        }
      );
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      localStorage.removeItem("adminToken");
      navigate("/admin/login");
    }
  };

  const pendingSubmissions = submissions.filter((s) => s.status === "pending");
  const reviewedSubmissions = submissions.filter((s) => s.status !== "pending");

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
        <h1 className="text-3xl font-semibold">Admin Panel</h1>
        <p className="text-white/90 mt-2">Review and approve place submissions</p>
      </div>

      {/* Content */}
      <div className="px-6 py-8">
        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 text-emerald-600 animate-spin" />
          </div>
        ) : (
          <>
            {/* Pending Submissions */}
            <div className="mb-12">
              <h2 className="text-2xl font-semibold text-gray-900 mb-6">
                Pending Submissions ({pendingSubmissions.length})
              </h2>

              {pendingSubmissions.length === 0 ? (
                <div className="text-center py-12 bg-white rounded-3xl border border-gray-100">
                  <p className="text-gray-500">No pending submissions</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {pendingSubmissions.map((submission) => (
                    <div
                      key={submission.id}
                      className="bg-white rounded-3xl overflow-hidden shadow-lg border border-gray-100"
                    >
                      {/* Image */}
                      <div className="relative h-64">
                        <img
                          src={submission.imageUrl}
                          alt={submission.name}
                          className="w-full h-full object-cover"
                        />
                        {submission.isHiddenGem && (
                          <div className="absolute top-4 right-4">
                            <Badge className="bg-gradient-to-r from-[#10b981] to-[#059669] text-white border-none px-4 py-2">
                              <Sparkles className="w-3 h-3 mr-1" />
                              Hidden Gem
                            </Badge>
                          </div>
                        )}
                      </div>

                      {/* Content */}
                      <div className="p-6">
                        <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                          {submission.name}
                        </h3>
                        <p className="text-gray-600 mb-2">📍 {submission.district}</p>
                        <Badge className="mb-4">{submission.category}</Badge>
                        <p className="text-gray-700 leading-relaxed mb-6">
                          {submission.description}
                        </p>

                        {/* Action Buttons */}
                        <div className="flex gap-3">
                          <button
                            onClick={() => handleApprove(submission.id)}
                            disabled={processingId === submission.id}
                            className="flex-1 bg-gradient-to-r from-[#10b981] to-[#059669] text-white py-3 rounded-full font-medium hover:shadow-lg transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                          >
                            {processingId === submission.id ? (
                              <Loader2 className="w-5 h-5 animate-spin" />
                            ) : (
                              <>
                                <Check className="w-5 h-5" />
                                Approve
                              </>
                            )}
                          </button>
                          <button
                            onClick={() => handleReject(submission.id)}
                            disabled={processingId === submission.id}
                            className="flex-1 bg-red-500 text-white py-3 rounded-full font-medium hover:shadow-lg transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                          >
                            {processingId === submission.id ? (
                              <Loader2 className="w-5 h-5 animate-spin" />
                            ) : (
                              <>
                                <X className="w-5 h-5" />
                                Reject
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Reviewed Submissions */}
            {reviewedSubmissions.length > 0 && (
              <div>
                <h2 className="text-2xl font-semibold text-gray-900 mb-6">
                  Reviewed Submissions ({reviewedSubmissions.length})
                </h2>
                <div className="space-y-4">
                  {reviewedSubmissions.map((submission) => (
                    <div
                      key={submission.id}
                      className="bg-white rounded-2xl p-5 border border-gray-100 flex items-center justify-between"
                    >
                      <div>
                        <h3 className="font-semibold text-gray-900">{submission.name}</h3>
                        <p className="text-sm text-gray-600">{submission.district}</p>
                      </div>
                      <Badge
                        className={
                          submission.status === "approved"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }
                      >
                        {submission.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Logout Button */}
      <div className="absolute bottom-6 right-6">
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white py-2 px-4 rounded-full font-medium hover:shadow-lg transition-all"
        >
          <LogOut className="w-5 h-5" />
          Logout
        </button>
      </div>
    </div>
  );
}