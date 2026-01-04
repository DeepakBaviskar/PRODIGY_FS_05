import { useState } from "react";
import { motion } from "framer-motion";
import { Image, Video, Smile, MapPin, Send } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";

export function CreatePost() {
  const [content, setContent] = useState("");

  const handleSubmit = () => {
    if (content.trim()) {
      console.log("Creating post:", content);
      setContent("");
    }
  };

  return (
    <motion.div
      className="p-5 rounded-2xl glass mb-6"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex gap-4">
        <div className="w-12 h-12 rounded-full gradient-coral flex items-center justify-center text-primary-foreground font-bold text-lg shrink-0">
          A
        </div>
        <div className="flex-1">
          <Textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="What's on your mind?"
            className="resize-none bg-transparent border-0 text-foreground placeholder:text-muted-foreground text-lg p-0 min-h-[60px] focus-visible:ring-0"
          />
          
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-border/50">
            <div className="flex gap-2">
              <motion.button
                className="p-2.5 rounded-xl text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Image className="w-5 h-5" />
              </motion.button>
              <motion.button
                className="p-2.5 rounded-xl text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Video className="w-5 h-5" />
              </motion.button>
              <motion.button
                className="p-2.5 rounded-xl text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Smile className="w-5 h-5" />
              </motion.button>
              <motion.button
                className="p-2.5 rounded-xl text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <MapPin className="w-5 h-5" />
              </motion.button>
            </div>

            <motion.button
              onClick={handleSubmit}
              disabled={!content.trim()}
              className="px-5 py-2.5 rounded-xl gradient-coral text-primary-foreground font-semibold flex items-center gap-2 shadow-glow hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none"
              whileHover={{ scale: content.trim() ? 1.02 : 1 }}
              whileTap={{ scale: content.trim() ? 0.98 : 1 }}
            >
              <Send className="w-4 h-4" />
              Post
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
