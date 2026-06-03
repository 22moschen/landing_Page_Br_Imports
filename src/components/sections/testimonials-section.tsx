"use client";

import React from "react";
import { motion } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    name: "João Silva",
    role: "iPhone 16 Pro Max",
    text: "A precisão técnica é impressionante. Troquei a tela e o dispositivo mantém todas as funções originais, incluindo o True Tone e vedação. O atendimento concierge é o melhor da região.",
    stars: 5,
  },
  {
    name: "Maria Oliveira",
    role: "Apple Watch Ultra 2",
    text: "Melhor curadoria de importados. Encontrei acessórios que nem as grandes lojas tinham. Transparência total e suporte pós-venda excepcional.",
    stars: 5,
  },
  {
    name: "Ricardo Santos",
    role: "MacBook Pro M3",
    text: "Resolveram uma falha na placa lógica que outras assistências disseram não ter conserto. Engenharia de alto nível e preço justo pela expertise entregue.",
    stars: 5,
  },
];

const TestimonialsSection = () => {
  return (
    <section className="py-24 md:py-40 relative overflow-hidden bg-[#050505]">
      <div className="container mx-auto px-4 md:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 md:mb-24 gap-8 md:gap-12">
          <div className="max-w-3xl text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block px-4 py-1.5 rounded-full glass border-white/5 mb-6 md:mb-8"
            >
              <span className="text-[9px] md:text-[10px] font-black tracking-[0.3em] text-primary uppercase">Social Proof • Trust</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-[1.1] md:leading-[0.9]"
            >
              Vozes de quem <br className="hidden md:block" />
              <span className="text-gradient">Confia</span>.
            </motion.h2>
          </div>
          <div className="flex gap-4 md:gap-6 justify-center lg:justify-end">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-14 h-14 md:w-16 md:h-16 rounded-xl md:rounded-[1.5rem] glass border-white/5 flex items-center justify-center hover:bg-primary/10 transition-colors group shadow-2xl"
            >
              <ChevronLeft className="w-6 h-6 md:w-8 md:h-8 text-white/50 group-hover:text-primary transition-colors" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-14 h-14 md:w-16 md:h-16 rounded-xl md:rounded-[1.5rem] glass border-white/5 flex items-center justify-center hover:bg-primary/10 transition-colors group shadow-2xl"
            >
              <ChevronRight className="w-6 h-6 md:w-8 md:h-8 text-white/50 group-hover:text-primary transition-colors" />
            </motion.button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] as any }}
              whileHover={{ y: -15 }}
              className="glass-card p-8 md:p-12 relative group min-h-[400px] md:min-h-[450px] flex flex-col justify-between"
            >
              <Quote className="absolute top-8 right-8 md:top-10 md:right-12 w-16 h-16 md:w-20 md:h-20 text-primary/5 group-hover:text-primary/10 transition-colors" />

              <div className="relative z-10">
                <div className="flex gap-1 mb-8 md:mb-10">
                  {[...Array(t.stars)].map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-primary text-primary shadow-neon" />
                  ))}
                </div>

                <p className="text-white/90 text-xl md:text-2xl font-medium italic mb-10 md:mb-12 leading-relaxed">
                  "{t.text}"
                </p>
              </div>

              <div className="flex items-center gap-4 md:gap-6 pt-8 md:pt-10 border-t border-white/5 relative z-10">
                <div className="w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center font-black text-primary text-lg md:text-xl shadow-xl ring-1 ring-white/10">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="font-black text-white text-lg md:text-xl tracking-tight mb-1">{t.name}</p>
                  <p className="text-[9px] md:text-[10px] text-primary font-black uppercase tracking-[0.3em]">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
