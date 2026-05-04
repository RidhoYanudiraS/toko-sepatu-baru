import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Star, Pencil, Trash2 } from "lucide-react";
import { supabase, type Review } from "@/lib/supabase";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

interface ReviewWithUser extends Review {
  users: { full_name: string } | null;
}

interface Props {
  productId: string;
}

function StarDisplay({ rating, max = 5 }: { rating: number; max?: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: max }).map((_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${
            i < rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"
          }`}
        />
      ))}
    </div>
  );
}

function StarInput({
  value,
  onChange,
}: {
  value: number;
  onChange: (v: number) => void;
}) {
  const [hovered, setHovered] = useState(0);
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => onChange(star)}
          onMouseEnter={() => setHovered(star)}
          onMouseLeave={() => setHovered(0)}
          className="focus:outline-none"
        >
          <Star
            className={`h-7 w-7 transition-colors ${
              star <= (hovered || value)
                ? "text-yellow-400 fill-yellow-400"
                : "text-gray-300"
            }`}
          />
        </button>
      ))}
    </div>
  );
}

export default function ProductReviews({ productId }: Props) {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { toast } = useToast();

  const [reviews, setReviews] = useState<ReviewWithUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [myReview, setMyReview] = useState<ReviewWithUser | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");

  useEffect(() => {
    fetchReviews();
  }, [productId]);

  useEffect(() => {
    if (user) {
      const mine = reviews.find((r) => r.user_id === user.id) ?? null;
      setMyReview(mine);
    } else {
      setMyReview(null);
    }
  }, [user, reviews]);

  const fetchReviews = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from("reviews")
        .select("*, users(full_name)")
        .eq("product_id", productId)
        .order("created_at", { ascending: false });
      if (error) throw error;
      setReviews((data as ReviewWithUser[]) || []);
    } catch (err) {
      console.error("Error fetching reviews:", err);
    } finally {
      setLoading(false);
    }
  };

  const openEditForm = (review?: ReviewWithUser) => {
    setRating(review?.rating ?? 0);
    setComment(review?.comment ?? "");
    setIsEditing(true);
  };

  const handleSubmit = async () => {
    if (!user) {
      navigate("/login", {
        state: { from: { pathname: window.location.pathname } },
      });
      return;
    }
    if (rating === 0) {
      toast({
        title: "Rating Required",
        description: "Please select a star rating.",
        variant: "destructive",
      });
      return;
    }

    setSubmitting(true);
    try {
      if (myReview) {
        const { error } = await supabase
          .from("reviews")
          .update({ rating, comment: comment.trim() || null })
          .eq("id", myReview.id);
        if (error) throw error;
        toast({ title: "Review Updated" });
      } else {
        const { error } = await supabase.from("reviews").insert({
          product_id: productId,
          user_id: user.id,
          rating,
          comment: comment.trim() || null,
        });
        if (error) throw error;
        toast({ title: "Review Submitted", description: "Thank you for your feedback!" });
      }
      setIsEditing(false);
      await fetchReviews();
    } catch (err) {
      console.error("Error submitting review:", err);
      toast({
        title: "Error",
        description: "Failed to submit review. Please try again.",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!myReview) return;
    setSubmitting(true);
    try {
      const { error } = await supabase
        .from("reviews")
        .delete()
        .eq("id", myReview.id);
      if (error) throw error;
      setMyReview(null);
      setRating(0);
      setComment("");
      setIsEditing(false);
      toast({ title: "Review Deleted" });
      await fetchReviews();
    } catch (err) {
      console.error("Error deleting review:", err);
      toast({
        title: "Error",
        description: "Failed to delete review.",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const average =
    reviews.length > 0
      ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
      : 0;

  const formatDate = (iso: string) =>
    new Date(iso).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });

  return (
    <Card className="mt-8">
      <CardHeader>
        <CardTitle className="flex items-center gap-3">
          Customer Reviews
          {reviews.length > 0 && (
            <span className="flex items-center gap-2 text-base font-normal text-gray-600">
              <StarDisplay rating={Math.round(average)} />
              <span className="font-semibold text-gray-900">
                {average.toFixed(1)}
              </span>
              <span>({reviews.length} review{reviews.length !== 1 ? "s" : ""})</span>
            </span>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Review form area */}
        {!user ? (
          <div className="p-4 bg-gray-50 rounded-lg text-center">
            <p className="text-sm text-gray-600 mb-3">
              Please log in to leave a review.
            </p>
            <Button
              size="sm"
              onClick={() =>
                navigate("/login", {
                  state: { from: { pathname: window.location.pathname } },
                })
              }
            >
              Log In to Review
            </Button>
          </div>
        ) : myReview && !isEditing ? (
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-center justify-between mb-1">
              <p className="text-sm font-medium text-blue-800">Your Review</p>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="ghost"
                  className="h-7 px-2 text-blue-700 hover:text-blue-900"
                  onClick={() => openEditForm(myReview)}
                >
                  <Pencil className="h-3.5 w-3.5 mr-1" />
                  Edit
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  className="h-7 px-2 text-red-600 hover:text-red-800"
                  onClick={handleDelete}
                  disabled={submitting}
                >
                  <Trash2 className="h-3.5 w-3.5 mr-1" />
                  Delete
                </Button>
              </div>
            </div>
            <StarDisplay rating={myReview.rating} />
            {myReview.comment && (
              <p className="mt-2 text-sm text-gray-700">{myReview.comment}</p>
            )}
          </div>
        ) : (
          <div className="p-4 border rounded-lg space-y-3">
            <p className="text-sm font-medium text-gray-800">
              {myReview ? "Edit Your Review" : "Write a Review"}
            </p>
            <StarInput value={rating} onChange={setRating} />
            <Textarea
              placeholder="Share your thoughts about this product (optional)"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows={3}
            />
            <div className="flex gap-2">
              <Button onClick={handleSubmit} disabled={submitting} size="sm">
                {submitting ? "Submitting..." : myReview ? "Update Review" : "Submit Review"}
              </Button>
              {isEditing && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setIsEditing(false)}
                  disabled={submitting}
                >
                  Cancel
                </Button>
              )}
            </div>
          </div>
        )}

        {/* Reviews list */}
        {loading ? (
          <p className="text-sm text-gray-500 text-center py-4">
            Loading reviews...
          </p>
        ) : reviews.length === 0 ? (
          <p className="text-sm text-gray-500 text-center py-4">
            No reviews yet. Be the first to review this product!
          </p>
        ) : (
          <div className="space-y-4">
            {reviews
              .filter((r) => r.user_id !== user?.id)
              .map((review) => (
                <div
                  key={review.id}
                  className="border-b pb-4 last:border-0 last:pb-0"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-medium text-sm text-gray-900">
                      {review.users?.full_name ?? "Customer"}
                    </span>
                    <span className="text-xs text-gray-400">
                      {formatDate(review.created_at)}
                    </span>
                  </div>
                  <StarDisplay rating={review.rating} />
                  {review.comment && (
                    <p className="mt-2 text-sm text-gray-700">
                      {review.comment}
                    </p>
                  )}
                </div>
              ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
