"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { MessageCircle, Search, Settings, Truck, ArrowRight, Star, ShieldCheck } from "lucide-react";

const steps = [
  {
    title: "Consultoria",
    description: "Inicie via WhatsApp. Diagnóstico preliminar e agendamento concierge.",
    icon: MessageCircle,
    color: "bg-blue-500",
  },
  {
    title: "Lab Analysis",
    description: "Análise técnica em laboratório com ferramentas de precisão microscópica.",
    icon: Search,
    color: "bg-primary",
  },
  {
    title: "Engineering",
    description: "Reparo seguindo protocolos oficiais Apple com componentes genuínos.",
    icon: Settings,
    color: "bg-accent",
  },
  {
    title: "Final Check",
    description: "Bateria de testes de performance e entrega com certificado de garantia.",
    icon: Truck,
    color: "bg-secondary",
  },
];

const ProcessSection = () => {
  return (
    <section id="process" className="py-24 md:py-40 relative bg-[#070707] overflow-hidden">
      {/* Background Decorative - Stripe Style */}
      <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent pointer-events-none" />

      <div className="container mx-auto px-4 md:px-12 relative z-10">
        <div className="text-center mb-12 md:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 rounded-full glass border-white/5 mb-6 md:mb-8"
          >
            <span className="text-[9px] md:text-[10px] font-black tracking-[0.3em] text-primary uppercase">Metodologia de Alta Performance</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-[1.1] md:leading-[0.9]"
          >
            Workflow de <br className="hidden md:block" />
            <span className="text-gradient">Precisão</span>.
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-16 relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden lg:block absolute top-[48px] left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary/20 to-transparent z-0" />

          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] as any }}
              className="relative z-10 flex flex-col items-center text-center group"
            >
              <div className="relative mb-8 md:mb-12">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="w-20 h-20 md:w-24 md:h-24 rounded-[1.5rem] md:rounded-[2rem] glass border-white/10 flex items-center justify-center relative z-10 shadow-2xl group-hover:border-primary/50 transition-all duration-700 group-hover:bg-primary/5"
                >
                  <step.icon className="w-8 h-8 md:w-10 md:h-10 text-primary group-hover:scale-110 transition-transform duration-700 shadow-neon" />
                </motion.div>

                {/* Step Number Badge */}
                <div className="absolute -top-3 -left-3 md:-top-4 md:-left-4 w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-white text-black flex items-center justify-center text-base md:text-lg font-black shadow-2xl z-20 ring-4 ring-[#070707]">
                  0{index + 1}
                </div>

                {/* Step Glow */}
                <div className="absolute inset-0 bg-primary/20 blur-[30px] md:blur-[40px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              </div>

              <h4 className="text-2xl md:text-3xl font-black mb-3 md:mb-6 tracking-tight group-hover:text-primary transition-colors">
                {step.title}
              </h4>
              <p className="text-base md:text-lg leading-relaxed px-4 md:px-6 opacity-70 group-hover:opacity-100 transition-opacity text-muted">
                {step.description}
              </p>

              {index < steps.length - 1 && (
                <div className="mt-8 lg:hidden">
                  <ArrowRight className="w-6 h-6 md:w-8 md:h-8 text-white/10 rotate-90" />
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Dynamic Badge - Tesla Style */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-20 md:mt-32 glass p-0 rounded-[2rem] md:rounded-[2.5rem] border-white/5 flex flex-col md:flex-row items-center justify-center overflow-hidden max-w-5xl mx-auto group"
        >
          {/* Image Left */}
          <div className="w-full md:w-1/2 h-64 md:h-auto relative min-h-[300px]">
            <Image
              src="/ProcessoTecnico.png"
              alt="Processo Técnico Bruno Imports"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover group-hover:scale-105 transition-transform duration-1000"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#070707]/80 md:to-[#070707]" />
          </div>

          {/* Content Right */}
          <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col gap-8 md:gap-12 relative z-10">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-primary/10 flex items-center justify-center">
                <Star className="text-primary w-5 h-5 md:w-6 md:h-6 fill-primary" />
              </div>
              <div className="text-center md:text-left">
                <p className="text-xs md:text-sm font-black text-white uppercase tracking-widest leading-none mb-1">99.9% Success Rate</p>
                <p className="text-[10px] md:text-xs text-muted font-medium uppercase tracking-widest">Em diagnósticos complexos</p>
              </div>
            </div>
            <div className="hidden md:block h-px w-full bg-white/10" />
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-primary/10 flex items-center justify-center">
                <ShieldCheck className="text-primary w-5 h-5 md:w-6 md:h-6" />
              </div>
              <div className="text-center md:text-left">
                <p className="text-xs md:text-sm font-black text-white uppercase tracking-widest leading-none mb-1">Garantia Global</p>
                <p className="text-[10px] md:text-xs text-muted font-medium uppercase tracking-widest">Válida em todo o território</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProcessSection;
