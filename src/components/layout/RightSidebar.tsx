import { motion } from "framer-motion";
import { Search, TrendingUp, Users } from "lucide-react";
import { Input } from "@/components/ui/input";

const trendingTopics = [
  { tag: "#TechNews", posts: "12.5K" },
  { tag: "#Design", posts: "8.2K" },
  { tag: "#ReactJS", posts: "5.7K" },
  { tag: "#StartupLife", posts: "4.1K" },
  { tag: "#AIArt", posts: "3.8K" },
];

const suggestedUsers = [
  { name: "Sarah Chen", handle: "@sarahchen", avatar: "S", followers: "24.5K" },
  { name: "Mike Torres", handle: "@miketorres", avatar: "M", followers: "18.3K" },
  { name: "Emma Wilson", handle: "@emmaw", avatar: "E", followers: "15.1K" },
];

export function RightSidebar() {
  return (
    <aside className="fixed right-0 top-0 h-screen w-80 bg-sidebar border-l border-sidebar-border flex flex-col py-6 px-4 z-50 overflow-y-auto scrollbar-hide">
      {/* Search */}
      <motion.div 
        className="relative mb-6"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input 
          placeholder="Search Vibe..." 
          className="pl-11 bg-muted border-0 rounded-xl h-11 text-foreground placeholder:text-muted-foreground focus-visible:ring-primary/50"
        />
      </motion.div>

      {/* Trending Topics */}
      <motion.div 
        className="rounded-2xl glass p-5 mb-6"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
      >
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-5 h-5 text-primary" />
          <h3 className="font-display font-bold text-foreground">Trending Now</h3>
        </div>
        <div className="space-y-4">
          {trendingTopics.map((topic, index) => (
            <motion.div
              key={topic.tag}
              className="flex items-center justify-between cursor-pointer group"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.15 + index * 0.05 }}
              whileHover={{ x: 4 }}
            >
              <div>
                <p className="font-semibold text-foreground group-hover:text-primary transition-colors">
                  {topic.tag}
                </p>
                <p className="text-sm text-muted-foreground">{topic.posts} posts</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Suggested Users */}
      <motion.div 
        className="rounded-2xl glass p-5"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
      >
        <div className="flex items-center gap-2 mb-4">
          <Users className="w-5 h-5 text-primary" />
          <h3 className="font-display font-bold text-foreground">Who to Follow</h3>
        </div>
        <div className="space-y-4">
          {suggestedUsers.map((user, index) => (
            <motion.div
              key={user.handle}
              className="flex items-center gap-3"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.25 + index * 0.05 }}
            >
              <div className="w-10 h-10 rounded-full gradient-sunset flex items-center justify-center text-primary-foreground font-semibold text-sm">
                {user.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-foreground truncate text-sm">{user.name}</p>
                <p className="text-xs text-muted-foreground truncate">{user.followers} followers</p>
              </div>
              <motion.button
                className="px-3 py-1.5 text-xs font-semibold rounded-full bg-primary text-primary-foreground hover:shadow-glow transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Follow
              </motion.button>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Footer */}
      <div className="mt-auto pt-6 text-xs text-muted-foreground">
        <p>© 2024 Vibe. All rights reserved.</p>
        <div className="flex gap-3 mt-2">
          <span className="hover:text-primary cursor-pointer transition-colors">Terms</span>
          <span className="hover:text-primary cursor-pointer transition-colors">Privacy</span>
          <span className="hover:text-primary cursor-pointer transition-colors">Help</span>
        </div>
      </div>
    </aside>
  );
}
