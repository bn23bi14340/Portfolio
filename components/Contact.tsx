import React from "react";
import { Mail, MapPin, Send, MessageSquare } from "lucide-react";
import { motion } from "framer-motion";

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-32 relative overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(244,114,182,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(244,114,182,0.05)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_at_center,black,transparent)] pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto glass-card rounded-[40px] p-8 md:p-12 overflow-hidden relative shadow-2xl shadow-primary/10">
          {/* Decorative Glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-[80px] pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/20 rounded-full blur-[80px] pointer-events-none"></div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 relative z-10">
            <div>
              <h2 className="font-display text-4xl font-bold mb-6 text-slate-900 dark:text-white">
                Let's start a <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                  Conversation.
                </span>
              </h2>
              <p className="text-slate-600 dark:text-slate-400 mb-10 text-lg">
                Got a cute idea? I have the magic solution. Let's connect to
                turn dreams into reality.
              </p>

              <div className="space-y-8">
                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 dark:bg-white/5 border border-primary/20 dark:border-white/10 flex items-center justify-center text-primary dark:text-white shadow-lg">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 uppercase tracking-wider font-bold mb-1">
                      Email
                    </div>
                    <div className="text-xl text-slate-900 dark:text-white font-display">
                      baongoc3205@gmail.com
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 dark:bg-white/5 border border-primary/20 dark:border-white/10 flex items-center justify-center text-primary dark:text-white shadow-lg">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 uppercase tracking-wider font-bold mb-1">
                      Location
                    </div>
                    <div className="text-xl text-slate-900 dark:text-white font-display">
                      Ha Noi City
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <form className="space-y-6">
              <div className="group">
                <input
                  type="text"
                  className="w-full bg-white/50 dark:bg-background/50 border-b-2 border-slate-200 dark:border-white/10 px-4 py-4 text-slate-900 dark:text-white text-lg focus:border-primary outline-none transition-all placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:bg-white/80 dark:focus:bg-white/5 rounded-t-lg"
                  placeholder="Your Name"
                />
              </div>
              <div className="group">
                <input
                  type="email"
                  className="w-full bg-white/50 dark:bg-background/50 border-b-2 border-slate-200 dark:border-white/10 px-4 py-4 text-slate-900 dark:text-white text-lg focus:border-primary outline-none transition-all placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:bg-white/80 dark:focus:bg-white/5 rounded-t-lg"
                  placeholder="Your Email"
                />
              </div>
              <div className="group">
                <textarea
                  rows={3}
                  className="w-full bg-white/50 dark:bg-background/50 border-b-2 border-slate-200 dark:border-white/10 px-4 py-4 text-slate-900 dark:text-white text-lg focus:border-primary outline-none transition-all placeholder:text-slate-400 dark:placeholder:text-slate-500 resize-none focus:bg-white/80 dark:focus:bg-white/5 rounded-t-lg"
                  placeholder="Your Message..."
                ></textarea>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="button"
                className="w-full bg-slate-900 dark:bg-white text-white dark:text-slate-500 font-bold py-5 rounded-xl hover:bg-primary dark:hover:bg-primary hover:text-white dark:hover:text-white transition-colors flex items-center justify-center gap-2 text-lg shadow-[0_0_20px_rgba(244,114,182,0.3)]"
              >
                Send Message
                <Send className="w-5 h-5" />
              </motion.button>
            </form>
          </div>
        </div>

        <div className="mt-20 flex justify-between items-center text-slate-500 text-sm font-medium border-t border-primary/10 dark:border-white/5 pt-8">
          <p>© 2026 Tran Bao Ngoc. Made with Love & Magic.</p>
          <div className="flex gap-4">
            <span>React</span>
            <span>•</span>
            <span>Tailwind</span>
            <span>•</span>
            <span>Figma</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
