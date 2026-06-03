"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { Menu, X, Smartphone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMobileMenu = useCallback(() => {
    setMobileMenuOpen((prev) => !prev);
    if (!mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [mobileMenuOpen]);

  const closeMenu = () => {
    setMobileMenuOpen(false);
    document.body.style.overflow = "unset";
  };

  const navLinks = [
    { name: "Início", href: "#home" },
    { name: "Serviços", href: "#services" },
    { name: "Produtos", href: "#products" },
    { name: "Benefícios", href: "#benefits" },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "fixed top-0 left-0 right-0 z-[100] transition-all duration-500",
        isScrolled
          ? "py-4 glass border-b border-white/5 shadow-2xl"
          : "bg-transparent py-8 border-b border-transparent"
      )}
    >
      <div className="container mx-auto px-4 md:px-12">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 md:gap-4 group" onClick={closeMenu}>
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
              className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg shadow-primary/20 ring-1 ring-white/20"
            >
              <Smartphone className="text-white w-6 h-6 md:w-7 md:h-7" />
            </motion.div>
            <div className="flex flex-col">
              <span className="text-base sm:text-lg md:text-2xl font-black tracking-tighter text-white leading-none">
                BRUNO <span className="text-primary">IMPORTS</span>
              </span>
              <span className="text-[7px] md:text-[10px] font-black tracking-[0.3em] text-white/40 uppercase">Apple Specialist</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-12">
            {navLinks.map((link, idx) => (
              <motion.div
                key={link.name}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * idx }}
              >
                <Link
                  href={link.href}
                  className="text-xs font-black uppercase tracking-[0.2em] text-white/50 hover:text-white transition-all duration-300 relative group"
                >
                  {link.name}
                  <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
                </Link>
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 }}
            >
              <Button
                variant="premium"
                size="lg"
                className="rounded-2xl font-black uppercase tracking-widest text-[10px] h-12 px-8 btn-shine"
                asChild
              >
                <a href="https://wa.me/5593984123555" target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
              </Button>
            </motion.div>
          </div>

          {/* Mobile Toggle */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            className="lg:hidden text-white w-10 h-10 md:w-12 md:h-12 glass rounded-xl md:rounded-2xl flex items-center justify-center border-white/10"
            onClick={toggleMobileMenu}
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu - Ultra Premium Fullscreen */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="lg:hidden fixed inset-0 z-[90] bg-[#050505] flex flex-col pt-32 px-8"
          >
            {/* Background Decorative Glow */}
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-full h-full bg-primary/10 blur-[120px] rounded-full pointer-events-none" />

            <div className="flex flex-col gap-8 relative z-10">
              {navLinks.map((link, idx) => (
                <motion.div
                  key={link.name}
                  initial={{ x: 50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <Link
                    href={link.href}
                    className="text-5xl font-black text-white tracking-tighter hover:text-primary transition-colors flex items-center justify-between group"
                    onClick={closeMenu}
                  >
                    {link.name}
                    <motion.span
                      whileHover={{ x: 10 }}
                      className="text-primary opacity-0 group-hover:opacity-100 transition-all"
                    >
                      →
                    </motion.span>
                  </Link>
                </motion.div>
              ))}

              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="pt-12 mt-auto pb-12"
              >
                <Button
                  variant="premium"
                  size="lg"
                  className="w-full h-20 text-xl font-black gap-4 rounded-[2rem] shadow-neon"
                  asChild
                >
                  <a href="https://wa.me/5593984123555" target="_blank" rel="noopener noreferrer">
                    <MessageCircle size={24} />
                    Falar com Especialista
                  </a>
                </Button>
                <p className="text-center text-white/30 text-xs font-black uppercase tracking-[0.3em] mt-8">
                  Brasil Novo - PA
                </p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
