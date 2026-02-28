import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MessageCircle, Phone, Video, Shield, Download } from "lucide-react";

const DOMAIN = "https://yoyochatapp.com";

export default function YoYoChatWebsite() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0b0f2a] via-[#141a4f] to-[#050816] text-white overflow-hidden">
      {/* NAVBAR */}
      <nav className="flex justify-between items-center px-8 py-6 max-w-7xl mx-auto">
        <a href={DOMAIN} className="flex items-center gap-3">
          <img
            src="/yoyochat-logo.png"
            alt="YoYoChat Logo"
            className="w-12 h-12 rounded-2xl"
          />
          <span className="text-2xl font-bold tracking-wide">YoYoChat</span>
        </a>

        <div className="hidden md:flex gap-10 text-white/80">
          <a href="#features" className="hover:text-cyan-400 transition">Features</a>
          <a href="#security" className="hover:text-cyan-400 transition">Security</a>
          <a href="#download" className="hover:text-cyan-400 transition">Download</a>
        </div>

        <a href={`${DOMAIN}/login`}>
          <Button className="bg-cyan-500 hover:bg-cyan-400 text-black rounded-2xl px-6">
            Sign In
          </Button>
        </a>
      </nav>

      {/* HERO SECTION */}
      <section className="max-w-7xl mx-auto px-8 py-24 grid md:grid-cols-2 gap-16 items-center">
        <div>
          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight mb-6">
            Connect Instantly <br />
            <span className="text-cyan-400">Chat. Call. Share.</span>
          </h1>

          <p className="text-lg text-white/70 mb-10 max-w-lg">
            YoYoChat is a real-time messaging app with crystal-clear voice and HD video calls. Stay connected with friends and family anywhere in the world.
          </p>

          <div id="download" className="flex gap-6">
            <a href={`${DOMAIN}/download`}>
              <Button className="bg-black text-white px-6 py-5 rounded-2xl border border-white/20 flex items-center gap-2 hover:bg-white hover:text-black transition">
                <Download size={18} /> App Store
              </Button>
            </a>
            <a href={`${DOMAIN}/download`}>
              <Button className="bg-black text-white px-6 py-5 rounded-2xl border border-white/20 flex items-center gap-2 hover:bg-white hover:text-black transition">
                <Download size={18} /> Google Play
              </Button>
            </a>
          </div>
        </div>

        {/* PHONE MOCKUP */}
        <div className="relative flex justify-center">
          <div className="absolute w-72 h-72 bg-cyan-500/30 blur-3xl rounded-full"></div>

          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ repeat: Infinity, duration: 4 }}
            className="relative z-10 w-72 h-[550px] rounded-3xl shadow-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-6"
          >
            <div className="bg-cyan-500 text-black rounded-xl p-3 mb-4 text-sm font-semibold">
              Hey! Ready to call? 📞
            </div>
            <div className="bg-white/10 rounded-xl p-3 mb-4 text-sm">
              Let’s start a video chat 🎥
            </div>
            <div className="bg-cyan-500 text-black rounded-xl p-3 text-sm font-semibold w-3/4 ml-auto">
              Joining now!
            </div>
          </motion.div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section id="features" className="py-24 px-8 max-w-7xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-16">Powerful Features</h2>

        <div className="grid md:grid-cols-3 gap-10">
          {[
            { icon: <MessageCircle size={40} />, title: "Instant Messaging" },
            { icon: <Phone size={40} />, title: "Voice Calls" },
            { icon: <Video size={40} />, title: "HD Video Chat" }
          ].map((feature, index) => (
            <Card
              key={index}
              className="rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 hover:scale-105 transition-transform duration-300"
            >
              <CardContent className="p-10 text-center">
                <div className="mb-6 flex justify-center text-cyan-400">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-4">{feature.title}</h3>
                <p className="text-white/60">
                  Enjoy smooth and secure communication with high performance and beautiful UI.
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* SECURITY SECTION */}
      <section id="security" className="py-24 px-8 bg-gradient-to-r from-cyan-600 to-blue-600 text-center">
        <Shield className="mx-auto mb-6 text-white" size={52} />
        <h2 className="text-4xl font-bold mb-6">Your Privacy Matters</h2>
        <p className="max-w-2xl mx-auto text-white/90 text-lg">
          YoYoChat uses end-to-end encryption to ensure your messages and calls remain private and secure at all times.
        </p>
      </section>

      {/* FOOTER */}
      <footer className="py-10 text-center text-white/50 border-t border-white/10">
        <p>© {new Date().getFullYear()} YoYoChat. All rights reserved.</p>
        <p className="mt-2">
          Official Website: 
          <a href={DOMAIN} className="text-cyan-400 hover:underline ml-1">
            yoyochatapp.com
          </a>
        </p>
      </footer>
    </div>
  );
}
