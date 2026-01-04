import { motion } from "framer-motion";
import { CreatePost } from "./CreatePost";
import { PostCard, Post } from "./PostCard";

const mockPosts: Post[] = [
  {
    id: "1",
    author: {
      name: "Jessica Kim",
      handle: "@jessicakim",
      avatar: "J",
      verified: true,
    },
    content: "Just shipped a new feature that's been in the works for months! 🚀\n\nSometimes the best feeling is seeing your hard work finally come to life. Big thanks to the team for making this happen!",
    timestamp: "2h",
    likes: 2847,
    comments: 142,
    shares: 89,
    isLiked: true,
  },
  {
    id: "2",
    author: {
      name: "Marcus Chen",
      handle: "@marcuschen",
      avatar: "M",
    },
    content: "The sunset from my apartment today was absolutely unreal 🌅\n\n#photography #citylife #sunset",
    image: "https://images.unsplash.com/photo-1495616811223-4d98c6e9c869?w=800&auto=format&fit=crop&q=60",
    timestamp: "4h",
    likes: 5234,
    comments: 256,
    shares: 167,
  },
  {
    id: "3",
    author: {
      name: "Aria Johnson",
      handle: "@ariaj",
      avatar: "A",
      verified: true,
    },
    content: "Hot take: The best code is the code you don't have to write.\n\nKeep it simple. Solve the problem. Move on.",
    timestamp: "6h",
    likes: 1893,
    comments: 423,
    shares: 211,
  },
  {
    id: "4",
    author: {
      name: "David Park",
      handle: "@davidpark",
      avatar: "D",
    },
    content: "Working on something exciting with the team! Can't wait to share more details soon 👀\n\nStay tuned for the big announcement...",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&auto=format&fit=crop&q=60",
    timestamp: "8h",
    likes: 934,
    comments: 78,
    shares: 34,
  },
  {
    id: "5",
    author: {
      name: "Luna Martinez",
      handle: "@lunam",
      avatar: "L",
    },
    content: "Coffee + good music + coding = perfect morning ☕️\n\nWhat's your go-to productivity stack?",
    timestamp: "12h",
    likes: 672,
    comments: 156,
    shares: 23,
    isBookmarked: true,
  },
];

export function Feed() {
  return (
    <div className="w-full">
      {/* Header */}
      <motion.div 
        className="sticky top-0 z-40 glass px-6 py-4 mb-6 rounded-2xl"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="flex items-center gap-4">
          <h1 className="text-2xl font-display font-bold text-foreground">Home</h1>
          <div className="flex-1" />
          <div className="flex gap-2">
            <button className="px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-medium">
              For You
            </button>
            <button className="px-4 py-2 rounded-xl text-muted-foreground hover:bg-muted text-sm font-medium transition-colors">
              Following
            </button>
          </div>
        </div>
      </motion.div>

      {/* Create Post */}
      <CreatePost />

      {/* Posts */}
      <div className="space-y-4">
        {mockPosts.map((post, index) => (
          <PostCard key={post.id} post={post} index={index} />
        ))}
      </div>
    </div>
  );
}
