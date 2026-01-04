import { motion } from "framer-motion";
import { MapPin, Calendar, Link as LinkIcon, Edit } from "lucide-react";
import { PostCard, Post } from "@/components/feed/PostCard";

const userProfile = {
  name: "Alex Morgan",
  handle: "@alexmorgan",
  avatar: "A",
  bio: "Full-stack developer passionate about building beautiful products. Coffee enthusiast ☕️ | React & TypeScript | Building cool things at @vibe",
  location: "San Francisco, CA",
  website: "alexmorgan.dev",
  joinedDate: "January 2021",
  following: 892,
  followers: 12400,
  posts: 347,
};

const userPosts: Post[] = [
  {
    id: "p1",
    author: {
      name: "Alex Morgan",
      handle: "@alexmorgan",
      avatar: "A",
      verified: true,
    },
    content: "Spent the weekend refactoring our entire codebase to TypeScript. Worth every minute! 🎯\n\nType safety isn't just about catching bugs - it's about developer confidence.",
    timestamp: "1d",
    likes: 423,
    comments: 67,
    shares: 34,
  },
  {
    id: "p2",
    author: {
      name: "Alex Morgan",
      handle: "@alexmorgan",
      avatar: "A",
      verified: true,
    },
    content: "New blog post: \"Building Scalable React Applications\"\n\nCovered component patterns, state management, and performance optimization.\n\nLink in bio! 🔗",
    timestamp: "3d",
    likes: 856,
    comments: 123,
    shares: 89,
  },
  {
    id: "p3",
    author: {
      name: "Alex Morgan",
      handle: "@alexmorgan",
      avatar: "A",
      verified: true,
    },
    content: "Morning coffee and coding sessions hit different ☕️\n\n#developerlife",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800&auto=format&fit=crop&q=60",
    timestamp: "5d",
    likes: 1234,
    comments: 89,
    shares: 45,
  },
];

export function ProfilePage() {
  return (
    <div className="w-full">
      {/* Cover & Profile Header */}
      <motion.div
        className="relative rounded-2xl overflow-hidden mb-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Cover Image */}
        <div className="h-48 gradient-sunset opacity-80" />
        
        {/* Profile Info */}
        <div className="relative px-6 pb-6">
          {/* Avatar */}
          <motion.div 
            className="absolute -top-16 left-6 w-32 h-32 rounded-full gradient-coral flex items-center justify-center text-primary-foreground font-display font-bold text-5xl border-4 border-background shadow-card"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            {userProfile.avatar}
          </motion.div>

          {/* Edit Button */}
          <div className="flex justify-end pt-4">
            <motion.button
              className="px-5 py-2.5 rounded-xl border border-border text-foreground font-semibold flex items-center gap-2 hover:bg-muted transition-colors"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Edit className="w-4 h-4" />
              Edit Profile
            </motion.button>
          </div>

          {/* Name & Handle */}
          <div className="mt-8">
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-display font-bold text-foreground">{userProfile.name}</h1>
              <span className="w-5 h-5 rounded-full bg-primary flex items-center justify-center text-xs text-primary-foreground">✓</span>
            </div>
            <p className="text-muted-foreground">{userProfile.handle}</p>
          </div>

          {/* Bio */}
          <p className="mt-4 text-foreground leading-relaxed">{userProfile.bio}</p>

          {/* Meta Info */}
          <div className="flex flex-wrap gap-4 mt-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              {userProfile.location}
            </span>
            <span className="flex items-center gap-1">
              <LinkIcon className="w-4 h-4" />
              <a href="#" className="text-primary hover:underline">{userProfile.website}</a>
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              Joined {userProfile.joinedDate}
            </span>
          </div>

          {/* Stats */}
          <div className="flex gap-6 mt-4">
            <div className="cursor-pointer hover:underline">
              <span className="font-bold text-foreground">{userProfile.following.toLocaleString()}</span>
              <span className="text-muted-foreground ml-1">Following</span>
            </div>
            <div className="cursor-pointer hover:underline">
              <span className="font-bold text-foreground">{userProfile.followers.toLocaleString()}</span>
              <span className="text-muted-foreground ml-1">Followers</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Tabs */}
      <motion.div 
        className="flex gap-1 p-1 rounded-xl bg-muted mb-6"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.3 }}
      >
        <button className="flex-1 py-2.5 rounded-lg bg-card text-foreground font-medium text-sm">
          Posts
        </button>
        <button className="flex-1 py-2.5 rounded-lg text-muted-foreground font-medium text-sm hover:text-foreground transition-colors">
          Replies
        </button>
        <button className="flex-1 py-2.5 rounded-lg text-muted-foreground font-medium text-sm hover:text-foreground transition-colors">
          Media
        </button>
        <button className="flex-1 py-2.5 rounded-lg text-muted-foreground font-medium text-sm hover:text-foreground transition-colors">
          Likes
        </button>
      </motion.div>

      {/* Posts */}
      <div className="space-y-4">
        {userPosts.map((post, index) => (
          <PostCard key={post.id} post={post} index={index} />
        ))}
      </div>
    </div>
  );
}
