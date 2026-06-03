"use client";

import React from "react";
import { motion } from "framer-motion";
import { MessageCircle, ArrowRight, Zap, ShieldCheck, Clock, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const CTASection = () => {
  return (
    <section className="py-24 md:py-40 relative overflow-hidden bg-[#050505]">
      {/* Background Ambient Glows - Ultra Premium */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(0,168,255,0.08)_0%,transparent_70%)] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-12 relative z-10">
        <div className="glass-card p-8 md:p-32 border-primary/20 text-center relative overflow-hidden group">
          {/* Animated Internal Glows */}
          <div className="absolute -top-40 -right-40 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-primary/20 blur-[100px] md:blur-[120px] rounded-full group-hover:scale-110 transition-transform duration-1000 opacity-50" />
          <div className="absolute -bottom-40 -left-40 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-accent/10 blur-[100px] md:blur-[120px] rounded-full group-hover:scale-110 transition-transform duration-1000 opacity-50" />

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] as any }}
            className="relative z-10"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 md:gap-3 px-4 md:px-6 py-1.5 md:py-2 rounded-full glass border-white/10 mb-8 md:mb-12 shadow-2xl"
            >
              <Zap className="w-3 md:w-4 h-3 md:h-4 text-primary animate-pulse" />
              <span className="text-[8px] md:text-[10px] font-black tracking-[0.3em] text-white uppercase">Atendimento Priority</span>
            </motion.div>

            <h2 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl xl:text-9xl font-black mb-8 md:mb-12 tracking-tighter leading-[1.1] md:leading-[0.85] max-w-5xl mx-auto">
              Sua tecnologia <br className="hidden md:block" />
              no <span className="text-gradient">Estado da Arte</span>.
            </h2>

            <p className="text-base md:text-xl lg:text-2xl xl:text-3xl mb-12 md:mb-20 max-w-3xl mx-auto font-medium leading-relaxed opacity-80 text-muted">
              Fale com um especialista agora e receba um diagnóstico premium para o seu dispositivo Apple.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-8">
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full sm:w-auto"
              >
                <Button
                  variant="premium"
                  size="lg"
                  className="w-full sm:w-auto h-14 md:h-24 px-8 md:px-16 rounded-[1.2rem] md:rounded-[2.5rem] text-lg md:text-2xl font-black gap-4 md:gap-6 btn-shine shadow-[0_30px_60px_rgba(0,168,255,0.3)]"
                  asChild
                >
                  <a href="https://wa.me/5593984123555" target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="w-6 md:w-8 h-6 md:h-8" />
                    Iniciar Reparo
                  </a>
                </Button>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full sm:w-auto"
              >
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto h-14 md:h-24 px-8 md:px-16 rounded-[1.2rem] md:rounded-[2.5rem] text-lg md:text-2xl font-bold glass border-white/10 hover:bg-white/5 transition-all group"
                  asChild
                >
                  <a href="https://instagram.com/br_imps" target="_blank" rel="noopener noreferrer">
                    Ver Portfólio
                    <ChevronRight className="w-6 md:w-7 h-6 md:h-7 ml-2 group-hover:translate-x-2 transition-transform" />
                  </a>
                </Button>
              </motion.div>
            </div>

            {/* Bottom Proof Grid */}
            <div className="mt-16 md:mt-32 grid grid-cols-1 sm:grid-cols-3 gap-8 md:gap-12 pt-8 md:pt-16 border-t border-white/5 max-w-4xl mx-auto">
              <div className="flex flex-col items-center gap-3 md:gap-4 group">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl glass flex items-center justify-center group-hover:bg-primary transition-colors">
                  <ShieldCheck className="text-primary w-5 md:w-6 h-5 md:h-6 group-hover:text-white" />
                </div>
                <span className="text-[10px] md:text-xs font-black text-white/40 uppercase tracking-[0.2em]">Seguro Total</span>
              </div>
              <div className="flex flex-col items-center gap-3 md:gap-4 group">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl glass flex items-center justify-center group-hover:bg-primary transition-colors">
                  <Clock className="text-primary w-5 md:w-6 h-5 md:h-6 group-hover:text-white" />
                </div>
                <span className="text-[10px] md:text-xs font-black text-white/40 uppercase tracking-[0.2em]">Reparo no Dia</span>
              </div>
              <div className="flex flex-col items-center gap-3 md:gap-4 group">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl glass flex items-center justify-center group-hover:bg-primary transition-colors">
                  <Zap className="text-primary w-5 md:w-6 h-5 md:h-6 group-hover:text-white" />
                </div>
                <span className="text-[10px] md:text-xs font-black text-white/40 uppercase tracking-[0.2em]">Hardware Genuíno</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
