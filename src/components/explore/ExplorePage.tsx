import { motion } from "framer-motion";
import { TrendingUp, Hash, Flame, Sparkles } from "lucide-react";

const trendingPosts = [
  {
    id: 1,
    category: "Technology",
    title: "AI is changing the game for developers",
    posts: "32.5K",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&auto=format&fit=crop&q=60",
  },
  {
    id: 2,
    category: "Design",
    title: "The new era of minimalist UI",
    posts: "18.2K",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&auto=format&fit=crop&q=60",
  },
  {
    id: 3,
    category: "Startups",
    title: "Founders share their journey",
    posts: "24.8K",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400&auto=format&fit=crop&q=60",
  },
  {
    id: 4,
    category: "Photography",
    title: "Street photography tips",
    posts: "15.1K",
    image: "https://images.unsplash.com/photo-1502982720700-bfff97f2ecac?w=400&auto=format&fit=crop&q=60",
  },
];

const categories = [
  { name: "Technology", icon: Sparkles, count: "125K" },
  { name: "Design", icon: Flame, count: "89K" },
  { name: "Business", icon: TrendingUp, count: "67K" },
  { name: "Lifestyle", icon: Hash, count: "45K" },
];

export function ExplorePage() {
  return (
    <div className="w-full">
      {/* Header */}
      <motion.div 
        className="sticky top-0 z-40 glass px-6 py-4 mb-6 rounded-2xl"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="text-2xl font-display font-bold text-foreground">Explore</h1>
        <p className="text-muted-foreground text-sm mt-1">Discover trending content and topics</p>
      </motion.div>

      {/* Categories */}
      <motion.div 
        className="grid grid-cols-2 gap-4 mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
      >
        {categories.map((category, index) => {
          const Icon = category.icon;
          return (
            <motion.div
              key={category.name}
              className="p-5 rounded-2xl glass-hover cursor-pointer group"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 0.1 + index * 0.05 }}
              whileHover={{ scale: 1.02, y: -2 }}
            >
              <div className="w-12 h-12 rounded-xl gradient-coral flex items-center justify-center mb-3 group-hover:shadow-glow transition-all">
                <Icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="font-semibold text-foreground">{category.name}</h3>
              <p className="text-sm text-muted-foreground">{category.count} posts</p>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Trending Posts */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
      >
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-5 h-5 text-primary" />
          <h2 className="text-xl font-display font-bold text-foreground">Trending Now</h2>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {trendingPosts.map((post, index) => (
            <motion.div
              key={post.id}
              className="rounded-2xl overflow-hidden glass-hover cursor-pointer group"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.25 + index * 0.05 }}
              whileHover={{ scale: 1.02, y: -2 }}
            >
              <div className="relative h-32 overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                <span className="absolute top-3 left-3 px-2 py-1 text-xs font-medium rounded-full bg-primary/20 text-primary backdrop-blur-sm">
                  {post.category}
                </span>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-foreground text-sm line-clamp-2 mb-2">{post.title}</h3>
                <p className="text-xs text-muted-foreground">{post.posts} posts</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
