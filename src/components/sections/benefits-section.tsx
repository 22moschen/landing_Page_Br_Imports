"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ShieldCheck, Gem, Truck, Users, Lock, Star, ChevronRight } from "lucide-react";

const benefits = [
  {
    title: "Garantia Vitalícia*",
    description: "Tranquilidade absoluta com garantia estendida em todos os nossos reparos especializados.",
    icon: ShieldCheck,
  },
  {
    title: "Peças Genuínas",
    description: "Trabalhamos exclusivamente com componentes de primeira linha, garantindo 100% da originalidade.",
    icon: Gem,
  },
  {
    title: "Concierge Express",
    description: "Comodidade total em Brasil Novo. Buscamos e entregamos seu dispositivo com seguro total.",
    icon: Truck,
  },
  {
    title: "Elite Tech Team",
    description: "Técnicos certificados Apple com anos de expertise em microeletrônica avançada.",
    icon: Users,
  },
  {
    title: "Privacy First",
    description: "Protocolos rigorosos de segurança para garantir a total integridade dos seus dados pessoais.",
    icon: Lock,
  },
];

const BenefitsSection = () => {
  return (
    <section id="benefits" className="py-24 md:py-40 relative overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 right-0 w-[400px] md:w-[800px] h-[400px] md:h-[800px] bg-primary/5 blur-[100px] md:blur-[150px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block px-4 py-1.5 rounded-full glass border-white/5 mb-6 md:mb-8"
            >
              <span className="text-[9px] md:text-[10px] font-black tracking-[0.2em] text-primary uppercase">O Diferencial Bruno Imports</span>
            </motion.div>

            <h2 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black mb-8 md:mb-12 tracking-tighter leading-[1.1] md:leading-[0.9]">
              Excelência em <br className="hidden md:block" />
              <span className="text-gradient">Cada Detalhe</span>.
            </h2>

            <p className="text-base md:text-xl lg:text-2xl mb-12 md:mb-20 max-w-2xl font-medium leading-relaxed text-muted">
              Não somos apenas uma assistência. Somos o seu centro de cuidado tecnológico de alta performance.
            </p>

            <div className="grid gap-8 md:gap-12">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.8 }}
                  className="flex gap-6 md:gap-8 group"
                >
                  <div className="flex-shrink-0 w-16 h-16 md:w-20 md:h-20 rounded-[1.5rem] md:rounded-[2rem] glass border-white/5 flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all duration-700 shadow-2xl">
                    <benefit.icon className="w-8 h-8 md:w-10 md:h-10 text-primary group-hover:text-white transition-colors duration-500" />
                  </div>
                  <div className="flex flex-col justify-center">
                    <h4 className="text-xl md:text-2xl font-black mb-2 md:mb-3 group-hover:text-primary transition-colors duration-300 tracking-tight">
                      {benefit.title}
                    </h4>
                    <p className="text-base md:text-lg leading-relaxed max-w-lg font-medium text-muted">
                      {benefit.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative"
          >
            <div className="glass-card aspect-[4/5] flex flex-col items-center justify-center p-12 md:p-20 relative overflow-hidden group">
              {/* Image Background */}
              <div className="absolute inset-0 z-0">
                <Image
                  src="/BeneficiosLaboratorio.png"
                  alt="Laboratório Bruno Imports"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover opacity-30 group-hover:scale-110 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent" />
              </div>

              {/* Dynamic Internal Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/5 opacity-50 z-1" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-primary/10 blur-[80px] md:blur-[120px] rounded-full animate-pulse-slow z-1" />

              <div className="relative z-10 text-center space-y-8 md:space-y-12">
                <motion.div
                  animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  className="w-24 h-24 md:w-32 md:h-32 rounded-[2rem] md:rounded-[2.5rem] glass border-primary/20 mx-auto flex items-center justify-center shadow-neon"
                >
                  <Star className="w-12 h-12 md:w-16 md:h-16 text-primary fill-primary" />
                </motion.div>

                <div className="space-y-2 md:space-y-4">
                  <div className="text-7xl md:text-9xl font-black tracking-tighter text-white">100%</div>
                  <div className="text-xl md:text-2xl font-black text-primary uppercase tracking-[0.3em]">Satisfação</div>
                </div>

                <p className="text-lg md:text-xl font-medium max-w-[280px] mx-auto leading-relaxed text-muted">
                  Compromisso inabalável com a perfeição técnica.
                </p>

                <motion.a
                  href="https://wa.me/5593984123555"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 text-primary font-black uppercase tracking-[0.2em] text-[10px] md:text-sm group/link pt-6 md:pt-8"
                >
                  Saiba mais
                  <ChevronRight className="w-4 h-4 md:w-5 md:h-5 group-hover/link:translate-x-2 transition-transform" />
                </motion.a>
              </div>
            </div>

            {/* Floating Visual Elements */}
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-6 md:-top-10 -right-6 md:-right-10 glass px-6 md:px-8 py-4 md:py-6 rounded-2xl md:rounded-3xl shadow-2xl border-white/10 z-20"
            >
              <div className="flex items-center gap-3 md:gap-4">
                <div className="w-2 md:w-3 h-2 md:h-3 rounded-full bg-green-500 animate-pulse" />
                <span className="text-[10px] md:text-sm font-black uppercase tracking-widest">Original Apple</span>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-6 md:-bottom-10 -left-6 md:-left-10 glass px-6 md:px-8 py-4 md:py-6 rounded-2xl md:rounded-3xl shadow-2xl border-white/10 z-20"
            >
              <div className="flex items-center gap-3 md:gap-4">
                <ShieldCheck className="w-5 md:w-6 h-5 md:h-6 text-primary" />
                <span className="text-[10px] md:text-sm font-black uppercase tracking-widest">Proteção Total</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
