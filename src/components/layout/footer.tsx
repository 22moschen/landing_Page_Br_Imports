"use client";

import React from "react";
import Link from "next/link";
import { Smartphone, Instagram, MessageCircle, MapPin, Phone, ArrowUpRight } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-32 border-t border-white/5 bg-background relative overflow-hidden">
      {/* Background Decorative - Apple Style */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_bottom,rgba(0,168,255,0.03)_0%,transparent_70%)] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 mb-24">
          
          <div className="lg:col-span-5 space-y-10">
            <Link href="/" className="flex items-center gap-4 group">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg shadow-primary/20 ring-1 ring-white/10">
                <Smartphone className="text-white w-8 h-8" />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-black tracking-tighter text-white leading-none">
                  BRUNO <span className="text-primary">IMPORTS</span>
                </span>
                <span className="text-[10px] font-black tracking-[0.3em] text-white/40 uppercase mt-1">Premium Care Center</span>
              </div>
            </Link>
            
            <p className="text-muted text-xl leading-relaxed max-w-md font-medium">
              Elevando o padrão de assistência técnica e curadoria tecnológica em Brasil Novo - PA. Sua tecnologia merece o melhor.
            </p>
            
            <div className="flex gap-6">
              <a 
                href="https://instagram.com/br_imps" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-14 h-14 rounded-2xl glass border-white/10 flex items-center justify-center hover:bg-primary transition-all duration-500 group shadow-xl"
              >
                <Instagram className="w-6 h-6 text-white/50 group-hover:text-white transition-colors" />
              </a>
              <a 
                href="https://wa.me/5593984123555" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-14 h-14 rounded-2xl glass border-white/10 flex items-center justify-center hover:bg-primary transition-all duration-500 group shadow-xl"
              >
                <MessageCircle className="w-6 h-6 text-white/50 group-hover:text-white transition-colors" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-white font-black mb-8 uppercase tracking-[0.3em] text-[10px]">Expertise</h4>
            <ul className="space-y-6">
              <li><Link href="#services" className="text-muted hover:text-primary text-sm font-black uppercase tracking-widest transition-all">iPhone Repair</Link></li>
              <li><Link href="#services" className="text-muted hover:text-primary text-sm font-black uppercase tracking-widest transition-all">iPad & Watch</Link></li>
              <li><Link href="#services" className="text-muted hover:text-primary text-sm font-black uppercase tracking-widest transition-all">Hardware Eng</Link></li>
              <li><Link href="#services" className="text-muted hover:text-primary text-sm font-black uppercase tracking-widest transition-all">Diagnostics</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-white font-black mb-8 uppercase tracking-[0.3em] text-[10px]">Company</h4>
            <ul className="space-y-6">
              <li><Link href="#home" className="text-muted hover:text-primary text-sm font-black uppercase tracking-widest transition-all">Início</Link></li>
              <li><Link href="#products" className="text-muted hover:text-primary text-sm font-black uppercase tracking-widest transition-all">Store</Link></li>
              <li><Link href="#benefits" className="text-muted hover:text-primary text-sm font-black uppercase tracking-widest transition-all">Qualidade</Link></li>
              <li><Link href="#process" className="text-muted hover:text-primary text-sm font-black uppercase tracking-widest transition-all">Workflow</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-white font-black mb-8 uppercase tracking-[0.3em] text-[10px]">Location</h4>
            <ul className="space-y-8">
              <li className="flex gap-4 group cursor-default">
                <MapPin className="w-6 h-6 text-primary flex-shrink-0" />
                <span className="text-muted text-sm font-medium leading-relaxed group-hover:text-white transition-colors">
                  Brasil Novo - PA, Centro.<br />
                  CEP: 68148-000
                </span>
              </li>
              <li className="flex gap-4 group cursor-default">
                <Phone className="w-6 h-6 text-primary flex-shrink-0" />
                <span className="text-muted text-sm font-black uppercase tracking-widest group-hover:text-white transition-colors">
                  (93) 98412-3555
                </span>
              </li>
              <li className="flex gap-4 group">
                <a 
                  href="https://wa.me/5593984123555" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-primary text-xs font-black uppercase tracking-[0.2em] group-hover:gap-5 transition-all"
                >
                  Suporte Imediato
                  <ArrowUpRight size={16} />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-white/20 text-[10px] font-black uppercase tracking-[0.4em]">
            © 2024 BRUNO IMPORTS. ALL RIGHTS RESERVED.
          </p>
          <div className="flex items-center gap-8">
            <p className="text-white/20 text-[10px] font-black uppercase tracking-[0.4em]">
              PRIVACY POLICY
            </p>
            <p className="text-white/20 text-[10px] font-black uppercase tracking-[0.4em]">
              TERMS OF SERVICE
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
