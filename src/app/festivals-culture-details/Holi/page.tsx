"use client";

import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Compass,
  MapPin,
  Calendar as CalendarIcon,
  ArrowRight,
  Share2,
  Heart,
  Navigation,
  Bus,
  Clock,
  Ticket,
  Calendar,
  Sparkles,
  Utensils,
  Truck,
  DollarSign,
  ShieldCheck,
  Star,
  MessageSquare,
  Send,
  MoreVertical,
  Pencil,
  Trash2,
  Info,
  Check,
  ThumbsUp,
  MessageCircle,
  CornerDownRight,
  ChevronDown,
  ChevronUp,
  Image as ImageIcon,
  X,
} from 'lucide-react';

interface ReplyType {
  id: number;
  name: string;
  userId: string;
  replyingToUser?: string;
  comment: string;
  timestamp: number;
  isEdited?: boolean;
  likes: number;
  isLiked: boolean;
  replies?: ReplyType[];
}

interface ReviewType {
  id: number;
  name: string;
  userId: string;
  rating: number;
  timestamp: number;
  comment: string;
  image: string | null;
  isEdited: boolean;
  likes: number;
  isLiked: boolean;
  replies: ReplyType[];
}

const INITIAL_BASE_TIME = 1770000000000;

export default function FestivalDetailsPage() {
  const [activeNav, setActiveNav] = useState('Overview');
  const currentUserName = "Nishu Raj";
  const currentUserId = "@nishu9";

  const [now, setNow] = useState<number>(() => INITIAL_BASE_TIME);

  useEffect(() => {
    const interval = setInterval(() => {
      setNow(Date.now());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const [isSaved, setIsSaved] = useState(false);
  const [saveCount, setSaveCount] = useState(998);
  const [showCopiedAlert, setShowCopiedAlert] = useState(false);

  // Toggle map to track which comment/reply replies are expanded
  const [expandedReplies, setExpandedReplies] = useState<{ [key: number]: boolean }>({});

  const toggleRepliesVisibility = (id: number) => {
    setExpandedReplies((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleToggleSave = () => {
    if (isSaved) {
      setIsSaved(false);
      setSaveCount((prev) => prev - 1);
    } else {
      setIsSaved(true);
      setSaveCount((prev) => prev + 1);
    }
  };

  const formatCount = (num: number) => {
    if (num < 1000) return num.toString();
    const kVal = (num / 1000).toFixed(1);
    if (kVal.endsWith('.0')) {
      return `${Math.floor(num / 1000)}k+`;
    }
    return `${kVal}k+`;
  };

  const timeAgo = (timestamp: number) => {
    const diffSeconds = Math.max(1, Math.floor((now - timestamp) / 1000));

    if (diffSeconds < 60) return `${diffSeconds}s`;

    const minutes = Math.floor(diffSeconds / 60);
    if (minutes < 60) return `${minutes} min`;

    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}hr`;

    const days = Math.floor(hours / 24);
    if (days < 7) return `${days}day`;

    const weeks = Math.floor(days / 7);
    if (weeks < 4) return `${weeks} week`;

    const months = Math.floor(days / 30);
    if (months < 12) return `${months} month`;

    const years = Math.floor(days / 365);
    return `${years} year`;
  };

  const handleShare = async () => {
    const shareData = {
      title: 'Holi Festival Celebration',
      text: 'Experience the vibrant festival of colors in Mathura and Vrindavan on TravelPeacely!',
      url: window.location.href,
    };

    try {
      await navigator.clipboard.writeText(window.location.href);
      setShowCopiedAlert(true);
      setTimeout(() => {
        setShowCopiedAlert(false);
      }, 5000);
    } catch (err) {
      console.error('Failed to copy: ', err);
    }

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.log('Error sharing:', err);
      }
    }
  };

  const [reviews, setReviews] = useState<ReviewType[]>([
    {
      id: 1,
      name: "Aman",
      userId: "@aman77",
      rating: 5,
      timestamp: INITIAL_BASE_TIME - 1000 * 60 * 30,
      comment: "Amaze experience! The temple celebrations in Mathura are totally out of this world.",
      image: null,
      isEdited: false,
      likes: 15,
      isLiked: false,
      replies: [
        {
          id: 101,
          name: "Shubham",
          userId: "@shubham99",
          replyingToUser: "@aman77",
          comment: "True! I loved the local food tour as well.",
          timestamp: INITIAL_BASE_TIME - 1000 * 60 * 10,
          isEdited: false,
          likes: 5,
          isLiked: false,
          replies: [],
        },
      ],
    },
    {
      id: 2,
      name: "Naman",
      userId: "@naman42",
      rating: 5,
      timestamp: INITIAL_BASE_TIME - 1000 * 60 * 120,
      comment: "Great planning guide. Highly recommended for anyone visiting Vrindavan for Holi.",
      image: "https://images.unsplash.com/photo-1604147706283-d7119b5b822c?auto=format&fit=crop&q=80&w=400",
      isEdited: false,
      likes: 8,
      isLiked: false,
      replies: [],
    },
  ]);

  const [newComment, setNewComment] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [imageError, setImageError] = useState('');

  const [openMenuId, setOpenMenuId] = useState<number | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editText, setEditText] = useState('');

  const [activeReplyTargetId, setActiveReplyTargetId] = useState<number | null>(null);
  const [nestedReplyText, setNestedReplyText] = useState('');

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (!target.closest('.comment-action-menu')) {
        setOpenMenuId(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        setImageError('Image size must be less than 10MB');
        setSelectedImage(null);
        return;
      }
      setImageError('');
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim() && !selectedImage) return;
    const currentTimestamp = Date.now();
    setNow(currentTimestamp);
    setReviews([
      ...reviews,
      {
        id: currentTimestamp,
        name: currentUserName,
        userId: currentUserId,
        rating: newRating,
        timestamp: currentTimestamp,
        comment: newComment,
        image: selectedImage,
        isEdited: false,
        likes: 0,
        isLiked: false,
        replies: [],
      },
    ]);
    setNewComment('');
    setSelectedImage(null);
    setImageError('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const addReplyRecursively = (list: ReplyType[], targetId: number, newReply: ReplyType): ReplyType[] => {
    return list.map((item) => {
      if (item.id === targetId) {
        return {
          ...item,
          replies: [...(item.replies || []), newReply],
        };
      }
      if (item.replies && item.replies.length > 0) {
        return {
          ...item,
          replies: addReplyRecursively(item.replies, targetId, newReply),
        };
      }
      return item;
    });
  };

  const toggleLikeRecursively = (list: ReplyType[], targetId: number): ReplyType[] => {
    return list.map((item) => {
      if (item.id === targetId) {
        return {
          ...item,
          isLiked: !item.isLiked,
          likes: item.isLiked ? item.likes - 1 : item.likes + 1,
        };
      }
      if (item.replies && item.replies.length > 0) {
        return {
          ...item,
          replies: toggleLikeRecursively(item.replies, targetId),
        };
      }
      return item;
    });
  };

  const editReplyRecursively = (list: ReplyType[], targetId: number, newCommentText: string): ReplyType[] => {
    return list.map((item) => {
      if (item.id === targetId) {
        return {
          ...item,
          comment: newCommentText,
          isEdited: true,
        };
      }
      if (item.replies && item.replies.length > 0) {
        return {
          ...item,
          replies: editReplyRecursively(item.replies, targetId, newCommentText),
        };
      }
      return item;
    });
  };

  const deleteReplyRecursively = (list: ReplyType[], targetId: number): ReplyType[] => {
    return list
      .filter((item) => item.id !== targetId)
      .map((item) => ({
        ...item,
        replies: item.replies ? deleteReplyRecursively(item.replies, targetId) : [],
      }));
  };

  const handleDeleteItem = (reviewId: number, targetId: number) => {
    if (reviewId === targetId) {
      setReviews(reviews.filter((rev) => rev.id !== reviewId));
    } else {
      setReviews(
        reviews.map((rev) => {
          if (rev.id === reviewId) {
            return {
              ...rev,
              replies: deleteReplyRecursively(rev.replies, targetId),
            };
          }
          return rev;
        })
      );
    }
    setOpenMenuId(null);
  };

  const handleStartEdit = (id: number, currentComment: string) => {
    setEditingId(id);
    setEditText(currentComment);
    setOpenMenuId(null);
  };

  const handleSaveEdit = (reviewId: number, targetId: number) => {
    if (!editText.trim()) return;
    if (reviewId === targetId) {
      setReviews(
        reviews.map((rev) => (rev.id === reviewId ? { ...rev, comment: editText, isEdited: true } : rev))
      );
    } else {
      setReviews(
        reviews.map((rev) => {
          if (rev.id === reviewId) {
            return {
              ...rev,
              replies: editReplyRecursively(rev.replies, targetId, editText),
            };
          }
          return rev;
        })
      );
    }
    setEditingId(null);
    setEditText('');
  };

  const handleToggleLike = (id: number) => {
    setReviews(
      reviews.map((rev) => {
        if (rev.id === id) {
          return {
            ...rev,
            isLiked: !rev.isLiked,
            likes: rev.isLiked ? rev.likes - 1 : rev.likes + 1,
          };
        }
        return rev;
      })
    );
  };

  const handleNestedReplySubmit = (reviewId: number, targetId: number, targetUser: string, e: React.FormEvent) => {
    e.preventDefault();
    if (!nestedReplyText.trim()) return;

    const currentTimestamp = Date.now();
    setNow(currentTimestamp);

    const newReplyObj: ReplyType = {
      id: currentTimestamp,
      name: currentUserName,
      userId: currentUserId,
      replyingToUser: targetUser,
      comment: nestedReplyText,
      timestamp: currentTimestamp,
      isEdited: false,
      likes: 0,
      isLiked: false,
      replies: [],
    };

    setReviews(
      reviews.map((rev) => {
        if (rev.id === reviewId) {
          if (targetId === reviewId) {
            return {
              ...rev,
              replies: [...rev.replies, newReplyObj],
            };
          } else {
            return {
              ...rev,
              replies: addReplyRecursively(rev.replies, targetId, newReplyObj),
            };
          }
        }
        return rev;
      })
    );

    setNestedReplyText('');
    setActiveReplyTargetId(null);
    setExpandedReplies((prev) => ({ ...prev, [targetId]: true }));
  };

  const handleNestedLikeSubmit = (reviewId: number, targetId: number) => {
    if (reviewId === targetId) {
      handleToggleLike(reviewId);
    } else {
      setReviews(
        reviews.map((rev) => {
          if (rev.id === reviewId) {
            return {
              ...rev,
              replies: toggleLikeRecursively(rev.replies, targetId),
            };
          }
          return rev;
        })
      );
    }
  };

  const renderReplies = (replyList: ReplyType[], reviewId: number) => {
    if (!replyList || replyList.length === 0) return null;

    return (
      <div className="pl-4 sm:pl-6 pt-3 space-y-3 border-t border-blue-950/60 mt-3">
        {replyList.map((rep) => {
          const displayName = rep.name || "Nishu Raj";
          const displayUserId = rep.userId || "@nishu9";
          const hasSubReplies = rep.replies && rep.replies.length > 0;
          const isExpanded = expandedReplies[rep.id];

          return (
            <div key={rep.id} className="bg-[#070b19] border border-blue-900/40 rounded-2xl p-3.5 space-y-2.5 text-xs shadow-md">
              <div className="flex items-start justify-between gap-2.5">
                <div className="flex items-start gap-2.5 flex-1">
                  <CornerDownRight className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-extrabold text-white">{displayName}</span>
                      {rep.isEdited && <span className="text-[9px] text-gray-500 italic">(Edited)</span>}
                      <span className="text-[10px] text-gray-400">{timeAgo(rep.timestamp)}</span>
                    </div>

                    {editingId === rep.id ? (
                      <div className="space-y-2 pt-1">
                        <input
                          type="text"
                          value={editText}
                          onChange={(e) => setEditText(e.target.value)}
                          className="w-full bg-[#050814] border border-blue-600 rounded-xl px-3 py-1.5 text-xs text-white outline-none"
                        />
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => handleSaveEdit(reviewId, rep.id)}
                            className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-3 py-1 rounded-lg text-[10px] cursor-pointer"
                          >
                            Save
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingId(null)}
                            className="bg-gray-800 hover:bg-gray-700 text-gray-300 px-3 py-1 rounded-lg text-[10px] cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <p className="text-gray-300 leading-relaxed">
                        <span className="inline-flex items-center gap-1.5 mr-1.5">
                          <strong className="text-blue-400 font-extrabold">{displayUserId}</strong>
                          {rep.replyingToUser && (
                            <span className="text-gray-400 text-[11px] font-normal">{rep.replyingToUser}</span>
                          )}
                        </span>
                        {rep.comment}
                      </p>
                    )}
                  </div>
                </div>

                {displayUserId === currentUserId && (
                  <div className="relative comment-action-menu">
                    <button
                      type="button"
                      onClick={() => setOpenMenuId(openMenuId === rep.id ? null : rep.id)}
                      className="text-gray-400 hover:text-white p-1 rounded-lg transition cursor-pointer"
                    >
                      <MoreVertical className="w-3.5 h-3.5" />
                    </button>

                    {openMenuId === rep.id && (
                      <div className="absolute right-0 mt-1 w-28 bg-[#050814] border border-blue-900/60 rounded-xl shadow-2xl py-1 z-50">
                        <button
                          type="button"
                          onClick={() => handleStartEdit(rep.id, rep.comment)}
                          className="w-full px-3 py-1.5 text-left text-xs text-gray-300 hover:bg-blue-600/20 hover:text-white flex items-center gap-1.5 transition cursor-pointer"
                        >
                          <Pencil className="w-3 h-3 text-blue-400" /> Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteItem(reviewId, rep.id)}
                          className="w-full px-3 py-1.5 text-left text-xs text-red-400 hover:bg-red-950/40 hover:text-red-300 flex items-center gap-1.5 transition cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" /> Delete
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="pl-6 flex items-center justify-between text-[11px] font-semibold text-gray-400 pt-1">
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => handleNestedLikeSubmit(reviewId, rep.id)}
                    className={`flex items-center gap-1 transition cursor-pointer ${
                      rep.isLiked ? 'text-blue-400 font-bold' : 'hover:text-white'
                    }`}
                  >
                    <ThumbsUp className={`w-3.5 h-3.5 ${rep.isLiked ? 'fill-blue-400' : ''}`} />
                    <span>{rep.likes} Likes</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setActiveReplyTargetId(activeReplyTargetId === rep.id ? null : rep.id);
                      setNestedReplyText('');
                    }}
                    className="flex items-center gap-1 hover:text-white transition cursor-pointer"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Reply</span>
                  </button>
                </div>

                {hasSubReplies && (
                  <button
                    type="button"
                    onClick={() => toggleRepliesVisibility(rep.id)}
                    className="text-blue-400 hover:text-blue-300 flex items-center gap-1 transition cursor-pointer font-bold"
                  >
                    <span>{isExpanded ? 'Hide Replies' : `View Reply (${rep.replies?.length})`}</span>
                    {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  </button>
                )}
              </div>

              {activeReplyTargetId === rep.id && (
                <form
                  onSubmit={(e) => handleNestedReplySubmit(reviewId, rep.id, displayUserId, e)}
                  className="pl-6 pt-2 flex gap-2"
                >
                  <input
                    type="text"
                    placeholder={`Reply to ${displayName} (${displayUserId})...`}
                    value={nestedReplyText}
                    onChange={(e) => setNestedReplyText(e.target.value)}
                    autoFocus
                    className="flex-1 bg-[#050814] border border-blue-900/60 rounded-xl px-3 py-2 text-xs text-white placeholder-gray-500 outline-none focus:border-blue-500 transition"
                  />
                  <button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-3 py-2 rounded-xl text-xs transition cursor-pointer"
                  >
                    Send
                  </button>
                </form>
              )}

              {hasSubReplies && isExpanded && rep.replies && renderReplies(rep.replies, reviewId)}
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#050814] text-white font-sans selection:bg-blue-600 selection:text-white pb-16 pt-4 relative">
      {showCopiedAlert && (
        <div className="fixed bottom-8 right-8 z-50 bg-blue-600 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-2 text-xs font-bold animate-bounce">
          <Check className="w-4 h-4" /> Link Copied to Clipboard!
        </div>
      )}

      {/* ================= HERO BANNER SECTION ================= */}
      <div className="max-w-360 mx-auto px-4 lg:px-6">
        <div className="relative w-full h-100 lg:h-112.5 rounded-3xl overflow-hidden shadow-2xl border border-blue-900/40">
          <Image
            src="https://images.unsplash.com/photo-1582356897415-4c3d25ddb5c9?auto=format&fit=crop&q=80&w=1600"
            alt="Holi Festival Celebration"
            fill
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-linear-to-t from-[#050814] via-[#050814]/60 to-transparent" />
          <div className="absolute inset-0 bg-linear-to-r from-[#050814]/90 via-transparent to-transparent" />

          <div className="absolute top-6 left-6 z-10">
            <Link
              href="/"
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer shadow-lg"
            >
              ← Back to Home
            </Link>
          </div>

          <div className="absolute top-6 right-6 flex items-center gap-3 z-10">
            <button
              onClick={handleToggleSave}
              className={`backdrop-blur-md border px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer shadow-lg ${
                isSaved
                  ? 'bg-rose-600/30 border-rose-500/50 text-white'
                  : 'bg-black/40 border-white/15 text-white hover:bg-black/60'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${isSaved ? 'text-rose-500 fill-rose-500' : 'text-rose-400'}`} />
              {isSaved ? 'Saved' : 'Save'} ({formatCount(saveCount)})
            </button>
            <button
              onClick={handleShare}
              className="bg-black/40 backdrop-blur-md border border-white/15 text-white px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1.5 hover:bg-black/60 transition cursor-pointer shadow-lg"
            >
              <Share2 className="w-3.5 h-3.5" /> Share
            </button>
          </div>

          <div className="absolute bottom-8 left-8 right-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-600/90 text-white text-[11px] font-bold shadow-lg shadow-blue-600/30">
                <Sparkles className="w-3.5 h-3.5" /> Most Popular
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
                Holi Festival Celebration
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-gray-200">
                <span className="flex items-center gap-1 text-blue-400 font-semibold">
                  <MapPin className="w-3.5 h-3.5" /> Mathura, Uttar Pradesh
                </span>
                <span className="flex items-center gap-1 text-gray-300">
                  <CalendarIcon className="w-3.5 h-3.5 text-gray-400" /> Mar 04, 2026 – Mar 06, 2026 (3 Days)
                </span>
              </div>

              <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">
                Experience the vibrant festival of colors with grand temple celebrations, traditional culture, and the true spirit of Braj.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button className="bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold px-6 py-3 rounded-2xl text-xs flex items-center gap-2 shadow-xl shadow-blue-600/30 transition cursor-pointer">
                <span>Explore Itinerary</span> <ArrowRight className="w-4 h-4" />
              </button>
              <button className="bg-[#090e1f]/80 backdrop-blur-md border border-blue-800/60 hover:border-blue-500 text-white font-bold px-6 py-3 rounded-2xl text-xs transition cursor-pointer shadow-xl">
                Book Your Experience
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ================= SUB NAVBAR NAVIGATION TABS ================= */}
      <div className="max-w-360 mx-auto px-4 lg:px-6 mt-6">
        <div className="bg-[#090e1f] border border-blue-950 rounded-2xl p-2 flex items-center justify-between gap-1 overflow-x-auto hide-scrollbar shadow-lg">
          <div className="flex items-center gap-1">
            {['Overview', 'Itinerary', 'Stays', 'Cafés', 'Activities', 'Transport', 'Community', 'Nearby'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveNav(tab)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap cursor-pointer ${
                  activeNav === tab
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                    : 'text-gray-400 hover:text-white hover:bg-blue-950/40'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <button className="bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-5 py-2 rounded-xl text-xs font-extrabold shadow-lg shadow-blue-600/30 transition whitespace-nowrap cursor-pointer shrink-0">
            Book Now 🚀
          </button>
        </div>
      </div>

      {/* ================= ABOUT THE FESTIVAL ================= */}
      <div className="max-w-360 mx-auto px-4 lg:px-6 mt-6">
        <div className="bg-[#090e1f] border border-blue-950 rounded-3xl p-6 shadow-xl space-y-3">
          <h3 className="font-extrabold text-sm text-white flex items-center gap-2">
            <Info className="w-4 h-4 text-blue-400" /> About the Festival
          </h3>
          <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
            Holi, celebrated widely across India and especially with unmatched zeal in the Braj region including Mathura, Vrindavan, and Barsana, marks the triumph of good over evil and the arrival of the spring harvest season. Pilgrims and global travelers gather to witness historic traditions like Lathmar Holi, vibrant temple rituals with flowers (Phoolon wali Holi), and joyous celebrations filled with organic colors, folk music, and traditional sweets like Gujiya and Thandai.
          </p>
        </div>
      </div>

      {/* ================= MAIN CONTENT GRID ================= */}
      <div className="max-w-360 mx-auto px-4 lg:px-6 mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-linear-to-b from-[#090e1f] to-[#070b19] border border-blue-900/50 rounded-3xl p-6 shadow-2xl space-y-5 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />

            <div className="flex items-center justify-between border-b border-blue-950 pb-4">
              <h3 className="font-extrabold text-sm text-white flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400 shadow-inner">
                  <Calendar className="w-4 h-4" />
                </div>
                Day-wise Itinerary
              </h3>
              <span className="text-xs font-bold text-blue-400 hover:text-blue-300 transition cursor-pointer flex items-center gap-1">
                View Full Itinerary →
              </span>
            </div>

            <div className="space-y-4">
              {[
                {
                  day: "Day 1",
                  date: "Mar 4, 2026",
                  title: "Arrival & Local Sightseeing",
                  cost: "₹1,500",
                  img: "https://images.unsplash.com/photo-1582356897415-4c3d25ddb5c9?auto=format&fit=crop&q=80&w=400",
                  timeline: [
                    { time: "10:00 AM", desc: "Arrive at Mathura Junction & hotel check-in" },
                    { time: "12:00 PM", desc: "Visit Shri Krishna Janmabhoomi Temple" },
                    { time: "04:00 PM", desc: "Explore local markets & street food" },
                    { time: "08:00 PM", desc: "Evening aarti at temples" },
                  ],
                },
                {
                  day: "Day 2",
                  date: "Mar 5, 2026",
                  title: "Holi Celebrations & Temple Visits",
                  cost: "₹2,000",
                  img: "https://images.unsplash.com/photo-1604147706283-d7119b5b822c?auto=format&fit=crop&q=80&w=400",
                  timeline: [
                    { time: "09:00 AM", desc: "Holi celebrations at Banke Bihari Temple (Vrindavan)" },
                    { time: "01:00 PM", desc: "Traditional lunch & local food" },
                    { time: "04:00 PM", desc: "Visit Prem Mandir & ISKCON Temple" },
                    { time: "08:00 PM", desc: "Cultural program & local shopping" },
                  ],
                },
                {
                  day: "Day 3",
                  date: "Mar 6, 2026",
                  title: "Vrindavan Exploration & Departure",
                  cost: "₹1,500",
                  img: "https://images.unsplash.com/photo-1567157577867-05ccb1388e66?auto=format&fit=crop&q=80&w=400",
                  timeline: [
                    { time: "09:00 AM", desc: "Visit Nidhivan & Seva Kunj" },
                    { time: "12:00 PM", desc: "Shopping & local crafts" },
                    { time: "03:00 PM", desc: "Return journey / departure" },
                  ],
                },
              ].map((it, idx) => (
                <div
                  key={idx}
                  className="bg-[#050814]/90 border border-blue-950 hover:border-blue-600/40 rounded-2xl p-4.5 space-y-3.5 transition-all shadow-[0_4px_20px_rgba(0,0,0,0.5)] group"
                >
                  <div className="flex items-center justify-between border-b border-blue-950/80 pb-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-7 h-7 rounded-xl flex items-center justify-center text-xs font-extrabold text-white shadow-lg ${
                          idx === 0
                            ? 'bg-linear-to-tr from-blue-600 to-indigo-600 shadow-blue-600/30'
                            : idx === 1
                            ? 'bg-linear-to-tr from-purple-600 to-pink-600 shadow-purple-600/30'
                            : 'bg-linear-to-tr from-emerald-600 to-teal-600 shadow-emerald-600/30'
                        }`}
                      >
                        {idx + 1}
                      </div>
                      <div>
                        <span className="font-extrabold text-xs text-white">{it.day}</span>
                        <span className="text-[11px] text-gray-400 ml-2 font-medium">
                          {it.date} — <span className="text-gray-200">{it.title}</span>
                        </span>
                      </div>
                    </div>
                    <div className="text-right bg-blue-950/40 border border-blue-800/40 px-3 py-1 rounded-xl">
                      <span className="text-[9px] text-blue-300 block font-semibold uppercase tracking-wider">
                        Est. Cost
                      </span>
                      <span className="text-xs font-black text-white">
                        {it.cost} <span className="text-[9px] text-gray-400 font-normal">(per person)</span>
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
                    <div className="sm:col-span-8 space-y-2.5 pl-2 relative before:absolute before:left-2.75 before:top-2 before:bottom-2 before:w-px before:bg-blue-900/60">
                      {it.timeline.map((t, i) => (
                        <div key={i} className="flex items-center gap-3 text-xs relative pl-4">
                          <span className="absolute left-2.25 w-1.5 h-1.5 rounded-full bg-blue-400 ring-4 ring-[#050814]" />
                          <span className="text-blue-400 font-bold w-16 text-[11px] bg-blue-600/10 border border-blue-500/20 px-2 py-0.5 rounded-lg text-center">
                            {t.time}
                          </span>
                          <span className="text-gray-300 text-[11px] font-medium">{t.desc}</span>
                        </div>
                      ))}
                    </div>

                    <div className="sm:col-span-4 relative aspect-3/4 w-full rounded-xl overflow-hidden border border-blue-900/50 shadow-md">
                      <Image
                        src={it.img}
                        alt={it.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#090e1f] border border-blue-950 rounded-3xl p-5 shadow-xl space-y-4">
            <h3 className="font-extrabold text-sm text-white flex items-center gap-2">
              <MapPin className="w-4 h-4 text-blue-400" /> Venue & Location
            </h3>

            <div className="relative h-48 w-full rounded-2xl overflow-hidden border border-blue-950">
              <Image
                src="https://images.unsplash.com/photo-1567157577867-05ccb1388e66?auto=format&fit=crop&q=80&w=600"
                alt="Venue"
                fill
                className="object-cover"
              />
            </div>

            <div>
              <h4 className="font-bold text-xs text-white">Shri Krishna Janmabhoomi Temple Complex</h4>
              <p className="text-[11px] text-blue-400 mt-0.5 flex items-center gap-1">
                <MapPin className="w-3 h-3" /> Janmabhoomi Marg, Mathura, Uttar Pradesh 281001
              </p>
            </div>

            <button className="w-full py-2.5 bg-blue-600/20 hover:bg-blue-600/30 border border-blue-500/40 text-blue-300 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer">
              <Navigation className="w-3.5 h-3.5" /> Get Directions
            </button>

            <div className="border-t border-blue-950 pt-3 space-y-2.5 text-xs">
              <div className="flex items-center justify-between text-gray-300">
                <span className="flex items-center gap-1.5 text-gray-400">
                  <Bus className="w-3.5 h-3.5 text-blue-400" /> Distance from Mathura Junction
                </span>
                <span className="font-semibold text-white">2.5 km (10 min)</span>
              </div>
              <div className="flex items-center justify-between text-gray-300">
                <span className="flex items-center gap-1.5 text-gray-400">
                  <Navigation className="w-3.5 h-3.5 text-blue-400" /> Nearest Bus Stand
                </span>
                <span className="font-semibold text-white">Mathura Bus Stand (3 km)</span>
              </div>
              <div className="flex items-center justify-between text-gray-300">
                <span className="flex items-center gap-1.5 text-gray-400">
                  <Clock className="w-3.5 h-3.5 text-blue-400" /> Entry Timings
                </span>
                <span className="font-semibold text-white">6:00 AM – 9:00 PM</span>
              </div>
              <div className="flex items-center justify-between text-gray-300">
                <span className="flex items-center gap-1.5 text-gray-400">
                  <Ticket className="w-3.5 h-3.5 text-blue-400" /> Ticket Info
                </span>
                <span className="font-semibold text-white text-right">Free Entry (Temple). Special Pass for Events</span>
              </div>
              <div className="flex items-center justify-between text-gray-300">
                <span className="flex items-center gap-1.5 text-gray-400">
                  <Calendar className="w-3.5 h-3.5 text-blue-400" /> Event Schedule
                </span>
                <span className="font-semibold text-blue-400 cursor-pointer hover:underline">
                  Check day-wise schedule below
                </span>
              </div>
            </div>
          </div>

          <div className="bg-[#090e1f] border border-blue-950 rounded-3xl p-5 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-sm text-white flex items-center gap-2">
                <Utensils className="w-4 h-4 text-blue-400" /> Famous Food of Mathura
              </h3>
              <span className="text-xs font-bold text-blue-400 cursor-pointer hover:underline">View All</span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[
                {
                  name: "Mathura Peda",
                  type: "Sweet",
                  price: "₹100 – ₹300",
                  loc: "Govind Mishthan Bhandar",
                  img: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&q=80&w=300",
                },
                {
                  name: "Kachori & Aloo Sabzi",
                  type: "Street Food",
                  price: "₹30 – ₹80",
                  loc: "Prem Kachori Bhandar",
                  img: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&q=80&w=300",
                },
                {
                  name: "Bedmi with Jalebi",
                  type: "Breakfast",
                  price: "₹50 – ₹120",
                  loc: "Sharma Bedmi Wale",
                  img: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=300",
                },
                {
                  name: "Lassi & Thandai",
                  type: "Beverage",
                  price: "₹40 – ₹100",
                  loc: "Brijwasi Lassi",
                  img: "https://images.unsplash.com/photo-1541658016709-82535e94bc69?auto=format&fit=crop&q=80&w=300",
                },
              ].map((food, idx) => (
                <div
                  key={idx}
                  className="bg-[#050814] border border-blue-950 rounded-2xl p-2.5 space-y-2 flex flex-col justify-between"
                >
                  <div className="relative h-24 w-full rounded-xl overflow-hidden">
                    <Image src={food.img} alt={food.name} fill className="object-cover" />
                  </div>
                  <div>
                    <h4 className="font-bold text-xs text-white leading-tight">{food.name}</h4>
                    <span className="inline-block px-2 py-0.5 rounded bg-blue-950 text-blue-300 text-[9px] font-semibold mt-1">
                      {food.type}
                    </span>
                  </div>
                  <div className="border-t border-blue-950/80 pt-1.5 flex items-center justify-between text-[10px]">
                    <span className="font-extrabold text-white">{food.price}</span>
                    <span className="text-gray-400 truncate max-w-22.5" title={food.loc}>
                      {food.loc}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ================= BOTTOM WIDE BANNER SECTION ================= */}
      <div className="max-w-360 mx-auto px-4 lg:px-6 mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <div className="bg-[#090e1f] border border-blue-950 rounded-3xl p-5 shadow-xl space-y-3">
          <h3 className="font-extrabold text-xs text-white flex items-center gap-2">
            <Truck className="w-4 h-4 text-blue-400" /> Transport & Getting Around
          </h3>
          <div className="space-y-2 text-[11px] text-gray-300">
            <p className="flex items-center justify-between">
              <span>🚂 Mathura Junction (Rail)</span>
              <span className="font-semibold text-white">~ 2.5 km</span>
            </p>
            <p className="flex items-center justify-between">
              <span>✈️ Agra Airport</span>
              <span className="font-semibold text-white">~ 60 km</span>
            </p>
            <p className="flex items-center gap-1.5 text-gray-300">
              <span>🛺 Local Taxis & Auto</span> — Easily available
            </p>
            <p className="flex items-center gap-1.5 text-gray-300">
              <span>🛺 E-Rickshaws</span> — Best for local travel
            </p>
            <p className="flex items-center gap-1.5 text-gray-300">
              <span>🅿️ Parking</span> — Available at major sites
            </p>
          </div>
        </div>

        <div className="bg-[#090e1f] border border-blue-950 rounded-3xl p-5 shadow-xl space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-xs text-white flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-blue-400" /> Complete Trip Budget
            </h3>
            <span className="text-[10px] text-gray-400">Per Person</span>
          </div>
          <div className="text-base font-black text-blue-400">₹8,000 – ₹15,000</div>
          <div className="space-y-2 text-[11px] text-gray-300 border-t border-blue-950 pt-2">
            <div className="flex items-center justify-between">
              <span>Stay</span> <span className="font-semibold text-white">₹2,000 – ₹5,000</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Food</span> <span className="font-semibold text-white">₹1,500 – ₹3,000</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Transport</span> <span className="font-semibold text-white">₹1,000 – ₹2,000</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Activities</span> <span className="font-semibold text-white">₹2,500 – ₹5,000</span>
            </div>
          </div>
        </div>

        <div className="bg-[#090e1f] border border-blue-950 rounded-3xl p-5 shadow-xl space-y-3">
          <h3 className="font-extrabold text-xs text-white flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-blue-400" /> Travel Tips & Safety
          </h3>
          <ul className="space-y-1.5 text-[11px] text-gray-300 list-disc list-inside">
            <li>Avoid crowded areas when possible.</li>
            <li>Use organic colors; avoid chemicals.</li>
            <li>Wear comfortable & old clothes.</li>
            <li>Keep water, sunglasses & sunscreen.</li>
            <li>Emergency: 112 (Police).</li>
          </ul>
        </div>

        <div className="bg-[#090e1f] border border-blue-950 rounded-3xl p-5 shadow-xl space-y-3">
          <h3 className="font-extrabold text-xs text-white flex items-center gap-2">
            <Info className="w-4 h-4 text-blue-400" /> Quick Information
          </h3>
          <div className="space-y-2 text-[11px] text-gray-300">
            <p className="flex items-center justify-between">
              <span>🌤️ Weather</span>
              <span className="font-semibold text-white">18°C – 32°C</span>
            </p>
            <p className="flex items-center justify-between">
              <span>🗣️ Language</span>
              <span className="font-semibold text-white">Hindi, Braj</span>
            </p>
            <p className="flex items-center justify-between">
              <span>💳 Payments</span>
              <span className="font-semibold text-white">Cash, UPI</span>
            </p>
            <p className="flex items-center justify-between">
              <span>🏥 Facilities</span>
              <span className="font-semibold text-white">ATM, Medical</span>
            </p>
          </div>
        </div>

        <div className="bg-[#090e1f] border border-blue-950 rounded-3xl p-5 shadow-xl space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-xs text-white flex items-center gap-2">
              <Compass className="w-4 h-4 text-blue-400" /> Nearby Attractions
            </h3>
            <span className="text-[10px] text-blue-400 cursor-pointer hover:underline">View All →</span>
          </div>
          <div className="space-y-2 text-[11px] text-gray-300">
            <p className="flex items-center justify-between">
              <span>📍 Janmabhoomi</span>
              <span className="font-semibold text-white">1.2 km</span>
            </p>
            <p className="flex items-center justify-between">
              <span>📍 Dwarkadhish</span>
              <span className="font-semibold text-white">2.8 km</span>
            </p>
            <p className="flex items-center justify-between">
              <span>📍 Vrindavan</span>
              <span className="font-semibold text-white">11 km</span>
            </p>
            <p className="flex items-center justify-between">
              <span>📍 Govardhan</span>
              <span className="font-semibold text-white">21 km</span>
            </p>
          </div>
        </div>
      </div>

      {/* ================= FULL WIDTH REVIEW & COMMENTS SECTION ================= */}
      <div className="max-w-360 mx-auto px-4 lg:px-6 mt-6">
        <div className="bg-[#090e1f] border border-blue-950 rounded-3xl p-6 shadow-xl space-y-6">
          <div className="flex items-center justify-between border-b border-blue-950 pb-4">
            <h3 className="font-extrabold text-sm text-white flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-blue-400" /> Review & Comments ({reviews.length})
            </h3>
            <div className="flex items-center gap-1 text-xs text-amber-400 font-bold">
              <Star className="w-3.5 h-3.5 fill-amber-400" /> 4.9 / 5.0 Rating
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {reviews.length === 0 ? (
              <p className="text-xs text-gray-400 text-center py-6">
                No reviews yet. Be the first to leave a review!
              </p>
            ) : (
              reviews.map((rev) => {
                const hasReplies = rev.replies && rev.replies.length > 0;
                const isExpanded = expandedReplies[rev.id];

                return (
                  <div key={rev.id} className="bg-[#050814] border border-blue-950/80 rounded-2xl p-4 space-y-3 relative">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-blue-600/20 border border-blue-500/40 text-blue-400 flex items-center justify-center text-xs font-bold">
                          {rev.name ? rev.name.charAt(0).toUpperCase() : rev.userId.charAt(1).toUpperCase()}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="font-bold text-xs text-white">{rev.name}</h4>
                            {rev.isEdited && <span className="text-[9px] text-gray-500 italic">(Edited)</span>}
                            <span className="text-[10px] text-gray-400">{timeAgo(rev.timestamp)}</span>
                          </div>
                          <span className="text-[10px] text-blue-400 font-semibold block">{rev.userId}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-0.5">
                          {[...Array(rev.rating)].map((_, i) => (
                            <Star key={i} className="w-3 h-3 text-amber-400 fill-amber-400" />
                          ))}
                        </div>

                        {rev.userId === currentUserId && (
                          <div className="relative comment-action-menu">
                            <button
                              type="button"
                              onClick={() => setOpenMenuId(openMenuId === rev.id ? null : rev.id)}
                              className="text-gray-400 hover:text-white p-1 rounded-lg transition cursor-pointer"
                            >
                              <MoreVertical className="w-4 h-4" />
                            </button>

                            {openMenuId === rev.id && (
                              <div className="absolute right-0 mt-1 w-28 bg-[#070b19] border border-blue-900/60 rounded-xl shadow-2xl py-1 z-50">
                                <button
                                  type="button"
                                  onClick={() => handleStartEdit(rev.id, rev.comment)}
                                  className="w-full px-3 py-1.5 text-left text-xs text-gray-300 hover:bg-blue-600/20 hover:text-white flex items-center gap-1.5 transition cursor-pointer"
                                >
                                  <Pencil className="w-3 h-3 text-blue-400" /> Edit
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleDeleteItem(rev.id, rev.id)}
                                  className="w-full px-3 py-1.5 text-left text-xs text-red-400 hover:bg-red-950/40 hover:text-red-300 flex items-center gap-1.5 transition cursor-pointer"
                                >
                                  <Trash2 className="w-3 h-3" /> Delete
                                </button>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </div>

                    {editingId === rev.id ? (
                      <div className="space-y-2 pt-1 pl-10">
                        <input
                          type="text"
                          value={editText}
                          onChange={(e) => setEditText(e.target.value)}
                          className="w-full bg-[#090e1f] border border-blue-600 rounded-xl px-3 py-1.5 text-xs text-white outline-none"
                        />
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => handleSaveEdit(rev.id, rev.id)}
                            className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-3 py-1 rounded-lg text-[10px] cursor-pointer"
                          >
                            Save
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingId(null)}
                            className="bg-gray-800 hover:bg-gray-700 text-gray-300 px-3 py-1 rounded-lg text-[10px] cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-2 pl-10">
                        <p className="text-xs text-gray-300 leading-relaxed">{rev.comment}</p>
                        {rev.image && (
                          <div className="relative h-40 w-48 rounded-xl overflow-hidden border border-blue-900/50 mt-2">
                            <Image src={rev.image} alt="Review attachment" fill className="object-cover" />
                          </div>
                        )}
                      </div>
                    )}

                    {/* LIKE, REPLY & VIEW REPLIES TOGGLE BUTTONS */}
                    <div className="pl-10 flex items-center justify-between pt-1 text-xs font-semibold text-gray-400">
                      <div className="flex items-center gap-4">
                        <button
                          type="button"
                          onClick={() => handleToggleLike(rev.id)}
                          className={`flex items-center gap-1.5 transition cursor-pointer ${
                            rev.isLiked ? 'text-blue-400 font-bold' : 'hover:text-white'
                          }`}
                        >
                          <ThumbsUp className={`w-3.5 h-3.5 ${rev.isLiked ? 'fill-blue-400' : ''}`} />
                          <span>{rev.likes} Likes</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setActiveReplyTargetId(activeReplyTargetId === rev.id ? null : rev.id);
                            setNestedReplyText('');
                          }}
                          className="flex items-center gap-1.5 hover:text-white transition cursor-pointer"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          <span>Reply</span>
                        </button>
                      </div>

                      {hasReplies && (
                        <button
                          type="button"
                          onClick={() => toggleRepliesVisibility(rev.id)}
                          className="text-blue-400 hover:text-blue-300 flex items-center gap-1 transition cursor-pointer font-bold"
                        >
                          <span>{isExpanded ? 'Hide Replies' : `View Reply (${rev.replies.length})`}</span>
                          {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                        </button>
                      )}
                    </div>

                    {/* REPLY INPUT FORM FOR MAIN REVIEW */}
                    {activeReplyTargetId === rev.id && (
                      <form
                        onSubmit={(e) => handleNestedReplySubmit(rev.id, rev.id, rev.userId, e)}
                        className="pl-10 pt-2 flex gap-2"
                      >
                        <input
                          type="text"
                          placeholder={`Reply to ${rev.name} (${rev.userId})...`}
                          value={nestedReplyText}
                          onChange={(e) => setNestedReplyText(e.target.value)}
                          autoFocus
                          className="flex-1 bg-[#090e1f] border border-blue-900/60 rounded-xl px-3 py-2 text-xs text-white placeholder-gray-500 outline-none focus:border-blue-500 transition"
                        />
                        <button
                          type="submit"
                          className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-3 py-2 rounded-xl text-xs transition cursor-pointer"
                        >
                          Send
                        </button>
                      </form>
                    )}

                    {/* RECURSIVE REPLIES DISPLAY SECTION (Shown only when expanded) */}
                    {hasReplies && isExpanded && rev.replies && renderReplies(rev.replies, rev.id)}
                  </div>
                );
              })
            )}
          </div>

          {/* ADD NEW COMMENT FORM */}
          <form onSubmit={handleAddReview} className="border-t border-blue-950 pt-4 space-y-3">
            <h4 className="font-bold text-xs text-gray-200">Leave your review & comment</h4>

            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-400">Rating:</span>
              <div className="flex items-center gap-1 cursor-pointer">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    onClick={() => setNewRating(star)}
                    className={`w-4 h-4 transition ${star <= newRating ? 'text-amber-400 fill-amber-400' : 'text-gray-600'}`}
                  />
                ))}
              </div>
            </div>

            {selectedImage && (
              <div className="relative inline-flex items-center gap-2 bg-[#050814] border border-blue-900 p-2 rounded-xl">
                <div className="relative h-12 w-12 rounded-lg overflow-hidden">
                  <Image src={selectedImage} alt="Upload preview" fill className="object-cover" />
                </div>
                <span className="text-[11px] text-gray-300">Image attached</span>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedImage(null);
                    if (fileInputRef.current) fileInputRef.current.value = '';
                  }}
                  className="text-red-400 hover:text-red-300 p-1 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            {imageError && <p className="text-[10px] text-red-500 font-semibold">{imageError}</p>}

            <div className="flex gap-2 items-center">
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleImageChange}
                accept="image/*"
                className="hidden"
              />

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="bg-[#050814] border border-blue-900/60 hover:border-blue-500 text-blue-400 p-2.5 rounded-xl transition cursor-pointer flex items-center justify-center"
                title="Upload Image (max 10MB)"
              >
                <ImageIcon className="w-4 h-4" />
              </button>

              <input
                type="text"
                placeholder="Share your experience about this festival (photos up to 10MB)..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                className="flex-1 bg-[#050814] border border-blue-900/60 rounded-xl px-3 py-2.5 text-xs text-white placeholder-gray-500 outline-none focus:border-blue-500 transition"
              />

              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-4 py-2.5 rounded-xl text-xs flex items-center gap-1.5 shadow-lg shadow-blue-600/30 transition cursor-pointer shrink-0"
              >
                <Send className="w-3.5 h-3.5" /> Post
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}