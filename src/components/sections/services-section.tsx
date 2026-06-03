"use client";

import React from "react";
import Image from "next/image";
import { motion, Variants } from "framer-motion";
import {
  Smartphone,
  Battery,
  Layers,
  Zap,
  Unlock,
  CheckCircle2,
  ArrowUpRight
} from "lucide-react";

const services = [
  {
    title: "Assistência iPhone",
    description: "Especialistas certificados do iPhone 11 ao 16 Pro Max. Diagnóstico preciso e reparo ágil com componentes genuínos.",
    icon: Smartphone,
    color: "from-blue-500/20 to-cyan-500/20",
    iconColor: "text-blue-400",
  },
  {
    title: "Troca de Tela",
    description: "Telas de alta fidelidade com calibração True Tone e vedação original de fábrica para manter a proteção IP68.",
    icon: Layers,
    color: "from-purple-500/20 to-pink-500/20",
    iconColor: "text-purple-400",
  },
  {
    title: "Troca de Bateria",
    description: "Células premium de alta densidade com suporte a ciclos originais. Recupere 100% da saúde e performance.",
    icon: Battery,
    color: "from-green-500/20 to-emerald-500/20",
    iconColor: "text-green-400",
  },
  {
    title: "Tampa Traseira",
    description: "Substituição a laser ultra-precisa que preserva o acabamento fosco e a integridade estrutural do chassi.",
    icon: Smartphone,
    color: "from-orange-500/20 to-yellow-500/20",
    iconColor: "text-orange-400",
  },
  {
    title: "Troca de Conector",
    description: "Reparo em portas Lightning/USB-C e microfones. Conexão estável para carregamento rápido e transferência de dados.",
    icon: Zap,
    color: "from-red-500/20 to-orange-500/20",
    iconColor: "text-red-400",
  },
  {
    title: "Desbloqueio",
    description: "Soluções avançadas de software para recuperação de acesso, contas e otimização de performance do sistema.",
    icon: Unlock,
    color: "from-indigo-500/20 to-blue-500/20",
    iconColor: "text-indigo-400",
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1] as any,
    },
  },
};

const ServicesSection = () => {
  return (
    <section id="services" className="py-24 md:py-40 relative overflow-hidden bg-[#070707]">
      {/* Background Decorative - Linear Style */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />

      <div className="container mx-auto px-4 md:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 md:mb-24 gap-8 md:gap-12">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block px-4 py-1.5 rounded-full glass border-white/5 mb-6 md:mb-8"
            >
              <span className="text-[9px] md:text-[10px] font-black tracking-[0.2em] text-primary uppercase">Expertise Apple Certificada</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-[1.1] md:leading-[0.9]"
            >
              Nossa <br className="hidden md:block" />
              <span className="text-gradient">Especialidade</span>.
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-base md:text-xl lg:text-2xl max-w-md font-medium leading-relaxed text-muted"
          >
            Engenharia de precisão para quem exige o máximo do seu hardware.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 relative z-20">
          {/* Featured Image Card */}
          <motion.div
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="sm:col-span-2 lg:col-span-3 glass-card overflow-hidden relative min-h-[400px] md:min-h-[500px] group mb-4"
          >
            <Image
              src="/Imagem2SeçãodeServiços.png"
              alt="Especialidade Bruno Imports"
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 100vw, 80vw"
              className="object-cover group-hover:scale-105 transition-transform duration-1000"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#070707] via-[#070707]/60 to-transparent p-8 md:p-16 flex flex-col justify-center">
              <div className="max-w-xl">
                <h3 className="text-3xl md:text-5xl font-black mb-6 tracking-tighter">
                  Engenharia de <br />
                  <span className="text-primary">Alta Precisão</span>.
                </h3>
                <p className="text-lg md:text-xl text-muted font-medium leading-relaxed mb-8">
                  Utilizamos equipamentos de ponta para garantir que seu dispositivo Apple retorne ao estado original de fábrica.
                </p>
                <div className="flex items-center gap-6">
                  <div className="flex -space-x-3">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-[#070707] bg-primary/20 flex items-center justify-center font-black text-[10px] text-primary glass">
                        {i}
                      </div>
                    ))}
                  </div>
                  <span className="text-xs font-black uppercase tracking-widest text-white/40">Técnicos Certificados</span>
                </div>
              </div>
            </div>
          </motion.div>

          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              whileHover={{ y: -12 }}
              className="group glass-card p-8 md:p-12 relative overflow-hidden flex flex-col justify-between min-h-[350px] md:min-h-[420px]"
            >
              {/* Card Ambient Glow */}
              <div className={`absolute -top-24 -right-24 w-64 h-64 bg-gradient-to-br ${service.color} blur-[80px] opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />

              <div className="relative z-10">
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-[1.5rem] md:rounded-[2rem] bg-white/5 flex items-center justify-center mb-8 md:mb-10 group-hover:scale-110 group-hover:bg-white/10 transition-all duration-700">
                  <service.icon className={`${service.iconColor} w-8 h-8 md:w-10 md:h-10`} />
                </div>

                <h3 className="text-2xl md:text-3xl font-black mb-4 md:mb-6 tracking-tight group-hover:text-primary transition-colors duration-300">
                  {service.title}
                </h3>

                <p className="text-base md:text-lg leading-relaxed font-medium mb-8 md:mb-12 text-muted">
                  {service.description}
                </p>
              </div>

              <div className="relative z-10 flex items-center justify-between pt-6 md:pt-8 border-t border-white/5">
                <div className="flex flex-col gap-1 md:gap-1.5">
                  <span className="flex items-center gap-2 text-[8px] md:text-[10px] font-black text-white/30 uppercase tracking-[0.2em]">
                    <CheckCircle2 className="w-3 md:w-3.5 h-3 md:h-3.5 text-primary" />
                    Qualidade Premium
                  </span>
                  <span className="flex items-center gap-2 text-[8px] md:text-[10px] font-black text-white/30 uppercase tracking-[0.2em]">
                    <CheckCircle2 className="w-3 md:w-3.5 h-3 md:h-3.5 text-primary" />
                    Garantia Certificada
                  </span>
                </div>
                <motion.a
                  href="https://wa.me/5593984123555"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, x: 5 }}
                  className="w-12 h-12 md:w-14 md:h-14 rounded-xl md:rounded-2xl glass border-white/10 flex items-center justify-center text-white/40 group-hover:text-primary group-hover:border-primary/30 transition-all shadow-xl"
                >
                  <ArrowUpRight size={24} className="md:w-7 md:h-7" />
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
