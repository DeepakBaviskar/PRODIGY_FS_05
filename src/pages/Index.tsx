import { useState } from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { RightSidebar } from "@/components/layout/RightSidebar";
import { Feed } from "@/components/feed/Feed";
import { ExplorePage } from "@/components/explore/ExplorePage";
import { NotificationsPage } from "@/components/notifications/NotificationsPage";
import { MessagesPage } from "@/components/messages/MessagesPage";
import { ProfilePage } from "@/components/profile/ProfilePage";
import { SettingsPage } from "@/components/settings/SettingsPage";
import { motion, AnimatePresence } from "framer-motion";

const Index = () => {
  const [activeTab, setActiveTab] = useState("home");

  const renderContent = () => {
    switch (activeTab) {
      case "home":
        return <Feed />;
      case "explore":
        return <ExplorePage />;
      case "notifications":
        return <NotificationsPage />;
      case "messages":
        return <MessagesPage />;
      case "profile":
        return <ProfilePage />;
      case "settings":
        return <SettingsPage />;
      default:
        return <Feed />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Left Sidebar */}
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
      
      {/* Main Content */}
      <main className="ml-72 mr-80 min-h-screen py-6 px-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Right Sidebar */}
      <RightSidebar />
    </div>
  );
};

export default Index;
