"use client";

import React from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Smartphone, ChevronRight, MessageCircle, Star, ShieldCheck, Zap, Truck, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

const HeroSection = () => {
  const { scrollY } = useScroll();
  const y2 = useTransform(scrollY, [0, 500], [0, -100]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);

  const trustBadges = [
    { icon: ShieldCheck, text: "Garantia em tudo" },
    { icon: Zap, text: "Reparo Expresso" },
    { icon: Truck, text: "Busca e Entrega" },
    { icon: Clock, text: "Suporte 24/7" },
  ];

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-28 md:pt-36 pb-12 md:pb-20 overflow-hidden">
      {/* Background Ambient Glows - Stripe/Apple Style */}
      <div className="absolute top-[-10%] right-[-5%] w-[300px] md:w-[800px] h-[300px] md:h-[800px] bg-primary/10 blur-[80px] md:blur-[150px] rounded-full animate-pulse-slow" />
      <div className="absolute bottom-[5%] left-[-10%] w-[250px] md:w-[600px] h-[250px] md:h-[600px] bg-accent/5 blur-[70px] md:blur-[120px] rounded-full animate-pulse-slow" style={{ animationDelay: '2s' }} />

      <div className="container mx-auto px-4 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">

          {/* Content Left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 text-center lg:text-left pt-8 lg:pt-0"
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass mb-4 md:mb-8 border-white/10 shadow-2xl"
            >
              <div className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </div>
              <span className="text-[9px] md:text-[10px] font-black text-primary tracking-[0.2em] uppercase">
                Apple Specialist • Brasil Novo - PA
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl xl:text-[100px] font-black leading-[1.1] md:leading-[0.9] mb-6 md:mb-8 tracking-tighter"
            >
              Sua tecnologia <br className="hidden md:block" />
              no <span className="text-gradient">Próximo Nível</span>.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-base md:text-xl lg:text-2xl text-muted mb-8 md:mb-12 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium"
            >
              Importação premium e assistência técnica especializada. Elevamos o padrão de cuidado com o seu iPhone e dispositivos Apple.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 md:gap-6"
            >
              <Button
                variant="premium"
                size="lg"
                className="w-full sm:w-auto h-14 md:h-20 px-6 md:px-12 rounded-[1.2rem] md:rounded-[2rem] text-base md:text-xl font-black gap-3 md:gap-4 group btn-shine shadow-[0_20px_50px_rgba(0,168,255,0.2)]"
                asChild
              >
                <a href="https://wa.me/5593984123555" target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="w-5 h-5 md:w-7 md:h-7" />
                  Orçamento Imediato
                  <ChevronRight className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="w-full sm:w-auto h-14 md:h-20 px-6 md:px-12 rounded-[1.2rem] md:rounded-[2rem] text-base md:text-xl font-bold glass border-white/10 hover:bg-white/5 transition-all"
                asChild
              >
                <a href="#services">Explorar Serviços</a>
              </Button>
            </motion.div>

            {/* Trust Badges - Stripe Style */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="mt-10 md:mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 pt-8 md:pt-12 border-t border-white/5"
            >
              {trustBadges.map((badge, i) => (
                <div key={i} className="flex flex-col items-center lg:items-start gap-2 md:gap-3 group">
                  <badge.icon className="w-5 h-5 md:w-6 md:h-6 text-primary group-hover:scale-110 transition-transform duration-300" />
                  <span className="text-[8px] md:text-xs font-black uppercase tracking-widest text-white/40 group-hover:text-white/80 transition-colors text-center lg:text-left">
                    {badge.text}
                  </span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Image/Visual Right - Tesla/Apple Style */}
          <motion.div
            className="lg:col-span-5 relative perspective-1000 hidden lg:block"
            style={{ y: y2, opacity }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotateY: 15 }}
              animate={{ opacity: 1, scale: 1, rotateY: -10 }}
              transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
              className="relative z-10 w-full aspect-[9/18.5] max-w-[340px] xl:max-w-[380px] mx-auto rounded-[3rem] md:rounded-[4rem] border-[10px] md:border-[14px] border-[#121212] bg-[#050505] overflow-hidden shadow-[0_0_100px_rgba(0,168,255,0.1)] ring-1 ring-white/10"
            >
              {/* Screen Content */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-accent/10" />
              <div className="absolute inset-0 w-full h-full">
                <Image
                  src="/imgherobanner.png"
                  alt="Bruno Imports Hero"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover opacity-80 group-hover:scale-110 transition-transform duration-1000"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-60" />
              </div>

              <div className="absolute inset-0 flex flex-col items-center justify-end p-12 text-center pb-16">
                <h3 className="text-3xl font-black tracking-tighter mb-4 uppercase">Bruno Imports</h3>
                <div className="h-1 w-16 bg-primary rounded-full mb-4" />
                <p className="text-white/60 text-[10px] font-black tracking-[0.4em] uppercase">Premium Care Center</p>
              </div>

              {/* Refined Glass Highlight */}
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-tr from-white/10 via-transparent to-transparent pointer-events-none" />
            </motion.div>

            {/* Floating Info Badges */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-20 -right-4 glass p-6 rounded-3xl shadow-2xl z-20 border-white/10 max-w-[200px]"
            >
              <div className="flex flex-col gap-2">
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map(i => <Star key={i} size={10} className="fill-primary text-primary" />)}
                </div>
                <p className="text-sm font-black text-white leading-tight">Melhor avaliada da região</p>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-40 -left-10 glass p-6 rounded-3xl shadow-2xl z-20 border-white/10"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <ShieldCheck className="text-primary w-6 h-6" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-muted font-black">Garantia</p>
                  <p className="text-base font-black">Certificada</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
