import { motion } from "framer-motion";
import { User, Bell, Lock, Palette, HelpCircle, LogOut, ChevronRight, Shield, Globe } from "lucide-react";
import { Switch } from "@/components/ui/switch";

const settingsGroups = [
  {
    title: "Account",
    items: [
      { id: "profile", label: "Edit Profile", icon: User, type: "link" },
      { id: "privacy", label: "Privacy & Safety", icon: Lock, type: "link" },
      { id: "security", label: "Security", icon: Shield, type: "link" },
    ],
  },
  {
    title: "Preferences",
    items: [
      { id: "notifications", label: "Notifications", icon: Bell, type: "toggle", enabled: true },
      { id: "appearance", label: "Appearance", icon: Palette, type: "link" },
      { id: "language", label: "Language", icon: Globe, type: "link", value: "English" },
    ],
  },
  {
    title: "Support",
    items: [
      { id: "help", label: "Help Center", icon: HelpCircle, type: "link" },
    ],
  },
];

export function SettingsPage() {
  return (
    <div className="w-full">
      {/* Header */}
      <motion.div 
        className="sticky top-0 z-40 glass px-6 py-4 mb-6 rounded-2xl"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="text-2xl font-display font-bold text-foreground">Settings</h1>
        <p className="text-muted-foreground text-sm mt-1">Manage your account preferences</p>
      </motion.div>

      {/* Settings Groups */}
      <div className="space-y-6">
        {settingsGroups.map((group, groupIndex) => (
          <motion.div
            key={group.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: groupIndex * 0.1 }}
          >
            <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3 px-2">
              {group.title}
            </h2>
            <div className="rounded-2xl glass overflow-hidden">
              {group.items.map((item, itemIndex) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.id}
                    className="flex items-center gap-4 p-4 cursor-pointer hover:bg-muted/50 transition-colors border-b border-border/50 last:border-0"
                    whileHover={{ x: 4 }}
                  >
                    <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center text-foreground">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <span className="font-medium text-foreground">{item.label}</span>
                      {item.value && (
                        <p className="text-sm text-muted-foreground">{item.value}</p>
                      )}
                    </div>
                    {item.type === "toggle" ? (
                      <Switch defaultChecked={item.enabled} />
                    ) : (
                      <ChevronRight className="w-5 h-5 text-muted-foreground" />
                    )}
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Logout Button */}
      <motion.button
        className="w-full mt-8 p-4 rounded-2xl glass text-destructive font-semibold flex items-center justify-center gap-2 hover:bg-destructive/10 transition-colors"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.4 }}
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
      >
        <LogOut className="w-5 h-5" />
        Log Out
      </motion.button>

      {/* Version */}
      <motion.p
        className="text-center text-xs text-muted-foreground mt-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.5 }}
      >
        Vibe v1.0.0
      </motion.p>
    </div>
  );
}
