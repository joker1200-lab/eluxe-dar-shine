import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send } from "lucide-react";
import { Button } from "@/components/ui/button";

const WHATSAPP_LINK = "https://wa.me/255746705500";

const quickReplies = [
  "I need a quote for home cleaning",
  "I'm interested in office cleaning",
  "What are your prices?",
  "I want to book a deep cleaning",
];

export const WhatsAppChat = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleQuickReply = (message: string) => {
    window.open(`${WHATSAPP_LINK}?text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
    <>
      {/* Chat Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full bg-[hsl(142,70%,45%)] text-white shadow-2xl flex items-center justify-center"
      >
        {isOpen ? (
          <X className="w-7 h-7" />
        ) : (
          <>
            <MessageCircle className="w-7 h-7" />
            {/* Pulse Animation */}
            <span className="absolute w-full h-full rounded-full bg-[hsl(142,70%,45%)] animate-pulse-ring" />
          </>
        )}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", duration: 0.3 }}
            className="fixed bottom-24 right-6 z-50 w-80 sm:w-96 rounded-2xl overflow-hidden shadow-2xl border border-border bg-card"
          >
            {/* Header */}
            <div className="bg-[hsl(142,70%,45%)] p-4 text-white">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold">Eluxe Cleaners</h4>
                  <p className="text-sm opacity-90">Typically replies in minutes</p>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-4 bg-muted/30">
              {/* Welcome Message */}
              <div className="bg-card rounded-lg p-4 shadow-sm mb-4">
                <p className="text-sm text-foreground mb-2">
                  👋 Hello! Welcome to Eluxe Cleaners.
                </p>
                <p className="text-sm text-muted-foreground">
                  How can we help you today? Click a quick reply or start a conversation.
                </p>
              </div>

              {/* Quick Replies */}
              <div className="space-y-2">
                {quickReplies.map((reply) => (
                  <motion.button
                    key={reply}
                    onClick={() => handleQuickReply(reply)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full text-left px-4 py-3 rounded-lg bg-card border border-border hover:border-primary/30 hover:bg-primary/5 transition-all text-sm"
                  >
                    {reply}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-border">
              <Button
                asChild
                variant="whatsapp"
                className="w-full"
              >
                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
                  <Send className="w-4 h-4 mr-2" />
                  Start Chat on WhatsApp
                </a>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
