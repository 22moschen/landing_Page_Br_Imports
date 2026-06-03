"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Headphones, Bluetooth, Smartphone, MousePointer2, Watch, ArrowRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const products = [
  {
    name: "AirPods Pro",
    category: "Apple Audio",
    icon: Bluetooth,
    price: "Sob consulta",
    tag: "Mais vendido",
    color: "from-blue-500/10 to-cyan-500/10"
  },
  {
    name: "Sony WH-1000XM5",
    category: "Hi-Fi Audio",
    icon: Headphones,
    price: "Sob consulta",
    tag: "Premium",
    color: "from-purple-500/10 to-pink-500/10"
  },
  {
    name: "Acessórios Genuínos",
    category: "Apple Original",
    icon: Smartphone,
    price: "R$ 49+",
    tag: "Essencial",
    color: "from-orange-500/10 to-red-500/10"
  },
  {
    name: "Apple Watch Ultra",
    category: "Wearables",
    icon: Watch,
    price: "Sob consulta",
    tag: "Lançamento",
    color: "from-green-500/10 to-emerald-500/10"
  },
  {
    name: "Logitech Elite",
    category: "Productivity",
    icon: MousePointer2,
    price: "R$ 99+",
    tag: "Elite",
    color: "from-indigo-500/10 to-blue-500/10"
  },
];

const ProductsSection = () => {
  return (
    <section id="products" className="py-24 md:py-40 bg-[#050505] relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 md:mb-24 gap-8 md:gap-12">
          <div className="max-w-3xl text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block px-4 py-1.5 rounded-full glass border-white/5 mb-6 md:mb-8"
            >
              <span className="text-[9px] md:text-[10px] font-black tracking-[0.2em] text-primary uppercase">Curadoria Tech Store</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-[1.1] md:leading-[0.9]"
            >
              Hardware <br className="hidden md:block" />
              <span className="text-gradient">Selecionado</span>.
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-auto"
          >
            <Button
              variant="outline"
              size="lg"
              className="w-full lg:w-auto h-14 md:h-20 px-8 md:px-12 rounded-[1.2rem] md:rounded-[2rem] glass font-black text-base md:text-lg border-white/5 group btn-shine"
              asChild
            >
              <a href="https://wa.me/5593984123555" target="_blank" rel="noopener noreferrer">
                Catálogo Completo
                <ArrowRight className="ml-3 w-5 h-5 md:w-6 md:h-6 group-hover:translate-x-2 transition-transform" />
              </a>
            </Button>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
          {/* Featured Product 1 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="sm:col-span-2 glass-card overflow-hidden relative min-h-[400px] group"
          >
            <Image
              src="/Imagem3SeçãodeProdutosDestaque.png"
              alt="Destaque Bruno Imports"
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
              className="object-cover group-hover:scale-105 transition-transform duration-1000"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent p-8 flex flex-col justify-end">
              <span className="text-primary font-black uppercase tracking-[0.3em] text-[10px] mb-2">Featured Selection</span>
              <h3 className="text-3xl font-black mb-4 tracking-tighter">Coleção Premium</h3>
              <p className="text-muted font-medium mb-6 max-w-sm">Os dispositivos mais desejados com garantia exclusiva Bruno Imports.</p>
              <Button variant="premium" className="w-fit rounded-xl px-8">Ver Detalhes</Button>
            </div>
          </motion.div>

          {/* Featured Product 2 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="sm:col-span-2 glass-card overflow-hidden relative min-h-[400px] group"
          >
            <Image
              src="/Imagem4SeçãodeProdutosDestaque.png"
              alt="Destaque Bruno Imports"
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
              className="object-cover group-hover:scale-105 transition-transform duration-1000"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent p-8 flex flex-col justify-end">
              <span className="text-primary font-black uppercase tracking-[0.3em] text-[10px] mb-2">New Arrival</span>
              <h3 className="text-3xl font-black mb-4 tracking-tighter">Lançamentos 2024</h3>
              <p className="text-muted font-medium mb-6 max-w-sm">Seja o primeiro a ter acesso às novidades do ecossistema Apple.</p>
              <Button variant="premium" className="w-fit rounded-xl px-8">Explorar</Button>
            </div>
          </motion.div>

          {products.map((product, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] as any }}
              whileHover={{ y: -15 }}
              className="group glass-card p-8 md:p-10 flex flex-col items-center text-center relative overflow-hidden"
            >
              {/* Product Glow */}
              <div className={`absolute -top-20 -right-20 w-48 h-48 bg-gradient-to-br ${product.color} blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />

              <div className="w-20 h-20 md:w-28 md:h-28 rounded-full bg-white/5 mb-8 md:mb-10 flex items-center justify-center group-hover:bg-primary/10 transition-all duration-700 relative shadow-2xl">
                <product.icon className="w-10 h-10 md:w-12 md:h-12 text-primary group-hover:scale-110 group-hover:rotate-6 transition-all duration-700" />
                {product.tag && (
                  <span className="absolute -top-2 -right-4 md:-right-6 px-2 md:px-3 py-1 rounded-lg bg-primary text-[8px] md:text-[10px] font-black text-white uppercase tracking-tighter shadow-neon ring-1 ring-white/20">
                    {product.tag}
                  </span>
                )}
              </div>

              <p className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.4em] text-primary mb-3 md:mb-4">
                {product.category}
              </p>

              <h4 className="text-xl md:text-2xl font-black mb-4 md:mb-6 tracking-tight group-hover:text-primary transition-colors">
                {product.name}
              </h4>

              <p className="text-muted text-lg md:text-xl font-medium mb-8 md:mb-10">
                {product.price}
              </p>

              <Button
                size="lg"
                variant="ghost"
                className="w-full h-12 md:h-14 rounded-xl border border-white/5 hover:border-primary/40 hover:bg-primary/5 font-black uppercase tracking-widest text-[10px] transition-all"
                asChild
              >
                <a href="https://wa.me/5593984123555" target="_blank" rel="noopener noreferrer">
                  Eu quero
                </a>
              </Button>
            </motion.div>
          ))}
        </div>

        {/* Dynamic Proof - Amazon/Apple Style */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-20 md:mt-32 flex flex-col items-center gap-4 md:gap-6 py-8 md:py-12 border-y border-white/5"
        >
          <div className="flex gap-1.5">
            {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-4 h-4 md:w-5 md:h-5 fill-primary text-primary" />)}
          </div>
          <p className="text-muted text-base md:text-lg font-medium text-center">
            Mais de <span className="text-white font-black">2.000 produtos</span> entregues com satisfação total.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default ProductsSection;
