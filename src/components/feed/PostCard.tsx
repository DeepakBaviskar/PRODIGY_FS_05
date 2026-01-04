import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, MessageCircle, Share2, Bookmark, MoreHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";

export interface Post {
  id: string;
  author: {
    name: string;
    handle: string;
    avatar: string;
    verified?: boolean;
  };
  content: string;
  image?: string;
  timestamp: string;
  likes: number;
  comments: number;
  shares: number;
  isLiked?: boolean;
  isBookmarked?: boolean;
}

interface PostCardProps {
  post: Post;
  index?: number;
}

export function PostCard({ post, index = 0 }: PostCardProps) {
  const [isLiked, setIsLiked] = useState(post.isLiked || false);
  const [isBookmarked, setIsBookmarked] = useState(post.isBookmarked || false);
  const [likeCount, setLikeCount] = useState(post.likes);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikeCount(prev => isLiked ? prev - 1 : prev + 1);
  };

  const formatNumber = (num: number) => {
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + "K";
    }
    return num.toString();
  };

  return (
    <motion.article
      className="p-5 rounded-2xl glass hover:bg-card/80 transition-all duration-300 cursor-pointer group"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      whileHover={{ y: -2 }}
    >
      {/* Header */}
      <div className="flex items-start gap-3 mb-3">
        <motion.div 
          className="w-12 h-12 rounded-full gradient-coral flex items-center justify-center text-primary-foreground font-bold text-lg shrink-0"
          whileHover={{ scale: 1.05 }}
        >
          {post.author.avatar}
        </motion.div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-foreground truncate">{post.author.name}</span>
            {post.author.verified && (
              <span className="w-4 h-4 rounded-full bg-primary flex items-center justify-center text-[10px] text-primary-foreground">✓</span>
            )}
            <span className="text-muted-foreground text-sm">·</span>
            <span className="text-muted-foreground text-sm">{post.timestamp}</span>
          </div>
          <p className="text-sm text-muted-foreground truncate">{post.author.handle}</p>
        </div>
        <button className="p-2 rounded-full hover:bg-muted transition-colors text-muted-foreground hover:text-foreground">
          <MoreHorizontal className="w-5 h-5" />
        </button>
      </div>

      {/* Content */}
      <div className="mb-4">
        <p className="text-foreground leading-relaxed whitespace-pre-wrap">{post.content}</p>
      </div>

      {/* Image */}
      {post.image && (
        <motion.div 
          className="mb-4 rounded-xl overflow-hidden"
          whileHover={{ scale: 1.01 }}
          transition={{ duration: 0.2 }}
        >
          <img 
            src={post.image} 
            alt="Post content" 
            className="w-full h-auto object-cover max-h-96"
          />
        </motion.div>
      )}

      {/* Actions */}
      <div className="flex items-center justify-between pt-2 border-t border-border/50">
        <motion.button
          onClick={handleLike}
          className={cn(
            "flex items-center gap-2 py-2 px-3 rounded-full transition-all",
            isLiked ? "text-red-500" : "text-muted-foreground hover:text-red-500 hover:bg-red-500/10"
          )}
          whileTap={{ scale: 0.9 }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={isLiked ? "liked" : "not-liked"}
              initial={{ scale: 0.5 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.5 }}
            >
              <Heart className={cn("w-5 h-5", isLiked && "fill-current")} />
            </motion.div>
          </AnimatePresence>
          <span className="text-sm font-medium">{formatNumber(likeCount)}</span>
        </motion.button>

        <motion.button
          className="flex items-center gap-2 py-2 px-3 rounded-full text-muted-foreground hover:text-ocean hover:bg-ocean/10 transition-all"
          whileTap={{ scale: 0.9 }}
        >
          <MessageCircle className="w-5 h-5" />
          <span className="text-sm font-medium">{formatNumber(post.comments)}</span>
        </motion.button>

        <motion.button
          className="flex items-center gap-2 py-2 px-3 rounded-full text-muted-foreground hover:text-mint hover:bg-mint/10 transition-all"
          whileTap={{ scale: 0.9 }}
        >
          <Share2 className="w-5 h-5" />
          <span className="text-sm font-medium">{formatNumber(post.shares)}</span>
        </motion.button>

        <motion.button
          onClick={() => setIsBookmarked(!isBookmarked)}
          className={cn(
            "p-2 rounded-full transition-all",
            isBookmarked ? "text-gold" : "text-muted-foreground hover:text-gold hover:bg-gold/10"
          )}
          whileTap={{ scale: 0.9 }}
        >
          <Bookmark className={cn("w-5 h-5", isBookmarked && "fill-current")} />
        </motion.button>
      </div>
    </motion.article>
  );
}
