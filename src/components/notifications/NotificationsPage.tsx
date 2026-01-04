import { motion } from "framer-motion";
import { Heart, MessageCircle, UserPlus, Repeat, AtSign } from "lucide-react";
import { cn } from "@/lib/utils";

const notifications = [
  {
    id: 1,
    type: "like",
    user: { name: "Sarah Chen", avatar: "S" },
    content: "liked your post",
    target: "Just shipped a new feature...",
    time: "2m",
    isNew: true,
  },
  {
    id: 2,
    type: "follow",
    user: { name: "Mike Torres", avatar: "M" },
    content: "started following you",
    time: "15m",
    isNew: true,
  },
  {
    id: 3,
    type: "comment",
    user: { name: "Emma Wilson", avatar: "E" },
    content: "commented on your post",
    target: "The best code is the code you don't have to write.",
    time: "1h",
    isNew: true,
  },
  {
    id: 4,
    type: "mention",
    user: { name: "David Park", avatar: "D" },
    content: "mentioned you in a post",
    target: "Great insights from @alexmorgan on this topic!",
    time: "3h",
    isNew: false,
  },
  {
    id: 5,
    type: "repost",
    user: { name: "Luna Martinez", avatar: "L" },
    content: "reposted your post",
    target: "Hot take: The best code is the code you don't have to write.",
    time: "6h",
    isNew: false,
  },
  {
    id: 6,
    type: "like",
    user: { name: "Alex Morgan", avatar: "A" },
    content: "and 24 others liked your post",
    target: "Working on something exciting with the team!",
    time: "12h",
    isNew: false,
  },
];

const getIcon = (type: string) => {
  switch (type) {
    case "like":
      return <Heart className="w-4 h-4" />;
    case "comment":
      return <MessageCircle className="w-4 h-4" />;
    case "follow":
      return <UserPlus className="w-4 h-4" />;
    case "repost":
      return <Repeat className="w-4 h-4" />;
    case "mention":
      return <AtSign className="w-4 h-4" />;
    default:
      return null;
  }
};

const getIconColor = (type: string) => {
  switch (type) {
    case "like":
      return "bg-red-500/20 text-red-500";
    case "comment":
      return "bg-ocean/20 text-ocean";
    case "follow":
      return "bg-primary/20 text-primary";
    case "repost":
      return "bg-mint/20 text-mint";
    case "mention":
      return "bg-violet/20 text-violet";
    default:
      return "bg-muted text-muted-foreground";
  }
};

export function NotificationsPage() {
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
            <h1 className="text-2xl font-display font-bold text-foreground">Notifications</h1>
            <p className="text-muted-foreground text-sm mt-1">Stay updated with your activity</p>
          </div>
          <button className="text-sm text-primary font-medium hover:underline">
            Mark all as read
          </button>
        </div>
      </motion.div>

      {/* Notifications List */}
      <div className="space-y-3">
        {notifications.map((notification, index) => (
          <motion.div
            key={notification.id}
            className={cn(
              "p-4 rounded-2xl glass-hover cursor-pointer flex gap-4 items-start",
              notification.isNew && "border-l-2 border-primary"
            )}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            whileHover={{ x: 4 }}
          >
            {/* Icon */}
            <div className={cn("w-10 h-10 rounded-full flex items-center justify-center shrink-0", getIconColor(notification.type))}>
              {getIcon(notification.type)}
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full gradient-sunset flex items-center justify-center text-primary-foreground font-semibold text-sm shrink-0">
                  {notification.user.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-foreground">
                    <span className="font-semibold">{notification.user.name}</span>{" "}
                    <span className="text-muted-foreground">{notification.content}</span>
                  </p>
                  {notification.target && (
                    <p className="text-sm text-muted-foreground mt-1 line-clamp-1">
                      "{notification.target}"
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Time */}
            <span className="text-xs text-muted-foreground shrink-0">{notification.time}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
