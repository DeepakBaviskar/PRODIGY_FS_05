import { motion } from "framer-motion";
import { Search, Edit, Check, CheckCheck } from "lucide-react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const conversations = [
  {
    id: 1,
    user: { name: "Sarah Chen", avatar: "S", online: true },
    lastMessage: "That sounds great! Let's schedule a call for tomorrow.",
    time: "2m",
    unread: 2,
  },
  {
    id: 2,
    user: { name: "Mike Torres", avatar: "M", online: true },
    lastMessage: "Thanks for the feedback on the design!",
    time: "1h",
    unread: 0,
  },
  {
    id: 3,
    user: { name: "Emma Wilson", avatar: "E", online: false },
    lastMessage: "Did you see the latest updates?",
    time: "3h",
    unread: 0,
  },
  {
    id: 4,
    user: { name: "David Park", avatar: "D", online: false },
    lastMessage: "I'll send over the documents soon.",
    time: "1d",
    unread: 0,
  },
  {
    id: 5,
    user: { name: "Luna Martinez", avatar: "L", online: true },
    lastMessage: "Looking forward to the collaboration!",
    time: "2d",
    unread: 0,
  },
];

export function MessagesPage() {
  return (
    <div className="w-full">
      {/* Header */}
      <motion.div 
        className="sticky top-0 z-40 glass px-6 py-4 mb-6 rounded-2xl"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-display font-bold text-foreground">Messages</h1>
            <p className="text-muted-foreground text-sm mt-1">Your conversations</p>
          </div>
          <motion.button
            className="w-10 h-10 rounded-xl gradient-coral flex items-center justify-center text-primary-foreground shadow-glow"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Edit className="w-5 h-5" />
          </motion.button>
        </div>
      </motion.div>

      {/* Search */}
      <motion.div 
        className="relative mb-6"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
      >
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input 
          placeholder="Search messages..." 
          className="pl-11 bg-muted border-0 rounded-xl h-12 text-foreground placeholder:text-muted-foreground focus-visible:ring-primary/50"
        />
      </motion.div>

      {/* Conversations */}
      <div className="space-y-2">
        {conversations.map((conversation, index) => (
          <motion.div
            key={conversation.id}
            className={cn(
              "p-4 rounded-2xl glass-hover cursor-pointer flex gap-4 items-center",
              conversation.unread > 0 && "bg-primary/5"
            )}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            whileHover={{ x: 4 }}
          >
            {/* Avatar with online indicator */}
            <div className="relative">
              <div className="w-14 h-14 rounded-full gradient-sunset flex items-center justify-center text-primary-foreground font-semibold text-lg">
                {conversation.user.avatar}
              </div>
              {conversation.user.online && (
                <span className="absolute bottom-0 right-0 w-4 h-4 bg-mint rounded-full border-2 border-background" />
              )}
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <span className={cn(
                  "font-semibold truncate",
                  conversation.unread > 0 ? "text-foreground" : "text-foreground"
                )}>
                  {conversation.user.name}
                </span>
                <span className="text-xs text-muted-foreground shrink-0">{conversation.time}</span>
              </div>
              <div className="flex items-center justify-between gap-2 mt-1">
                <p className={cn(
                  "text-sm truncate",
                  conversation.unread > 0 ? "text-foreground font-medium" : "text-muted-foreground"
                )}>
                  {conversation.lastMessage}
                </p>
                {conversation.unread > 0 ? (
                  <span className="w-5 h-5 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center shrink-0">
                    {conversation.unread}
                  </span>
                ) : (
                  <CheckCheck className="w-4 h-4 text-primary shrink-0" />
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Empty State Hint */}
      <motion.div
        className="mt-8 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.4 }}
      >
        <p className="text-sm text-muted-foreground">
          Click on a conversation to start chatting
        </p>
      </motion.div>
    </div>
  );
}
