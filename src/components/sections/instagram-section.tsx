"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Instagram, ArrowUpRight, Smartphone, Watch, Headphones, Bluetooth, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const posts = [
  { icon: Smartphone, color: "from-blue-500 to-cyan-500", image: "/Insta1.png" },
  { icon: Watch, color: "from-purple-500 to-pink-500", image: "/Insta2.png" },
  { icon: Headphones, color: "from-orange-500 to-red-500", image: "/insta3.png" },
  { icon: Bluetooth, color: "from-green-500 to-emerald-500", image: "/Insta1.png" }, // Reusando Insta1 para o 4º slot por enquanto
];

const InstagramSection = () => {
  return (
    <section className="py-24 md:py-40 relative bg-[#070707] overflow-hidden">
      <div className="container mx-auto px-4 md:px-12">
        <div className="glass-card p-8 md:p-32 relative overflow-hidden group">
          {/* Animated Background Glow - Instagram Brand Colors */}
          <div className="absolute top-0 right-0 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-gradient-to-tr from-[#f09433] via-[#e6683c] to-[#bc1888] blur-[80px] md:blur-[120px] opacity-10 group-hover:opacity-20 transition-opacity duration-1000" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-center relative z-10">
            <div className="lg:col-span-6 text-center lg:text-left">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="w-20 h-20 md:w-24 md:h-24 rounded-[2rem] md:rounded-[2.5rem] bg-gradient-to-tr from-[#f09433] via-[#e6683c] to-[#bc1888] flex items-center justify-center mb-8 md:mb-12 shadow-[0_20px_40px_rgba(230,104,60,0.3)] mx-auto lg:mx-0"
              >
                <Instagram className="text-white w-10 h-10 md:w-12 md:h-12" />
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter mb-6 md:mb-10 leading-[1.1] md:leading-[0.9]"
              >
                O ecossistema <br className="hidden md:block" />
                no seu <span className="text-gradient">Feed</span>.
              </motion.h2>

              <p className="text-base md:text-xl lg:text-2xl font-medium mb-10 md:mb-16 max-w-lg mx-auto lg:mx-0 leading-relaxed text-muted">
                Reparos em tempo real, unboxings exclusivos e o lifestyle premium da Bruno Imports.
              </p>

              <Button
                variant="premium"
                size="lg"
                className="h-14 md:h-20 px-8 md:px-12 rounded-[1.2rem] md:rounded-[2rem] text-base md:text-xl font-black gap-4 group btn-shine w-full sm:w-auto"
                asChild
              >
                <a href="https://instagram.com/br_imps" target="_blank" rel="noopener noreferrer">
                  @br_imps
                  <ArrowUpRight className="w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </a>
              </Button>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4 md:gap-8">
              {posts.map((post, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30, rotate: i % 2 === 0 ? -4 : 4 }}
                  whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] as any }}
                  whileHover={{ scale: 1.05, y: -10, rotate: i % 2 === 0 ? 2 : -2 }}
                  className="aspect-square rounded-[2rem] md:rounded-[3rem] glass border-white/5 flex items-center justify-center relative overflow-hidden group/item shadow-2xl bg-surface/50"
                >
                  {/* Post Image */}
                  <Image
                    src={post.image}
                    alt={`Instagram Post ${i + 1}`}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover opacity-40 group-hover/item:opacity-60 group-hover/item:scale-110 transition-all duration-700"
                  />

                  <div className={`absolute inset-0 bg-gradient-to-br ${post.color} opacity-0 group-hover/item:opacity-20 transition-opacity duration-700`} />
                  <post.icon className="w-12 h-12 md:w-20 md:h-20 text-white/5 group-hover/item:text-primary/40 group-hover/item:scale-110 transition-all duration-700 relative z-10" />

                  <div className="absolute bottom-4 left-4 right-4 md:bottom-8 md:left-8 md:right-8 flex justify-between items-center opacity-0 group-hover/item:opacity-100 transition-all duration-500 translate-y-4 group-hover/item:translate-y-0">
                    <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg md:rounded-xl glass border-white/10 flex items-center justify-center">
                      <Instagram size={14} className="text-white/70 md:hidden" />
                      <Instagram size={18} className="text-white/70 hidden md:block" />
                    </div>
                    <div className="flex items-center gap-1 md:gap-2">
                      <span className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.2em] text-white/70">View Story</span>
                      <ChevronRight size={12} className="text-white/70 md:hidden" />
                      <ChevronRight size={14} className="text-white/70 hidden md:block" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InstagramSection;
