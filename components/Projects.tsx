'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { FaBriefcase } from 'react-icons/fa';
import { useRef } from 'react';

export default function Projects() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 380;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const projects = [
    { title: "SaaS de Automatización de Leads y CRM Inteligente", 
      desc: "Plataforma web integral desarrollada con Next.js y FastAPI. Automatiza la captura, limpieza y sincronización de clientes potenciales en tiempo real hacia CRMs comerciales. Incluye un panel interactivo de analíticas avanzadas, control de usuarios con JWT y procesamiento asíncrono con Python para optimizar flujos comerciales.", 
      image: "/images/saas-dashboard.jpg" },
    { title: "Landing Page para Fintech de Microcréditos", 
      desc: "Desarrollo frontend enfocado 100% en conversión y UX/CRO. Implementada con Next.js y Tailwind CSS, logrando puntuaciones perfectas en Core Web Vitals. Integra un simulador de crédito interactivo y flujos de captura validados.", 
      image: "/images/fintech-analyzer.png" },
    { title: "Plataforma Multi-Agentes IA para el sector Inmobiliario", 
      desc: "Desarrollo frontend y backend enfocado 100% en la Automatización de tareas para el Sector Inmobiliario.", 
      image: "/images/multi-agents.jpg" },

    { title: "Motor de Microservicios y API para E-Commerce", 
      desc: "Backend de alto rendimiento construido con Python para conectar tiendas digitales con las APIs de Meta Ads (Conversions API). Centraliza la atribución de conversiones y automatiza reportes avanzados de embudos de venta.", 
      image: "/images/e-commerce.jpg" },
    
  ];

  return (
    <section className="bg-zinc-50 pt-6 pb-20" id="projects">
      {/* Separador superior */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-zinc-300 to-transparent mb-12" />

      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-6">
          <div className="text-black px-8 py-4 rounded-3xl inline-flex items-center gap-4">
            <div className="w-10 h-10 bg-emerald-500 rounded-2xl flex items-center justify-center text-3xl">
              <FaBriefcase size={32} color="black" />
            </div>
            <h2 className="text-4xl font-bold">Mis Proyectos</h2>
          </div>

          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            className="btn my-2 px-6 py-3.5 bg-emerald-500 hover:bg-emerald-600 text-zinc-900 font-semibold rounded-full flex items-center gap-2 text-base shadow-lg"
          >
            Ver Más Proyectos
            <ArrowRight />
          </motion.a>
        </div>

        {/* Scroll Area */}
        <div className="relative bg-zinc-100 rounded-3xl p-10 mb-8 overflow-hidden">
          {/* Navigation Arrows */}
          <button
            onClick={() => scroll('left')}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-30 bg-white/90 hover:bg-white text-zinc-800 p-3 rounded-full shadow-lg transition hidden md:flex"
          >
            <ChevronLeft size={24} />
          </button>

          <button
            onClick={() => scroll('right')}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-30 bg-white/90 hover:bg-white text-zinc-800 p-3 rounded-full shadow-lg transition hidden md:flex"
          >
            <ChevronRight size={24} />
          </button>

          {/* Proyectos Scroll */}
          <div 
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto pb-6 scrollbar-hide snap-x snap-mandatory"
          >
            {projects.map((project, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -12 }}
                className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all w-[340px] flex-shrink-0 snap-start relative z-10"
              >
                <div className="relative h-52 bg-zinc-200">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50 vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-7">
                  <h3 className="font-semibold text-2xl mb-3">{project.title}</h3>
                  <p className="text-zinc-600 leading-relaxed line-clamp-3">
                    {project.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA Final */}
        <div className="bg-gradient-to-br from-emerald-600 to-teal-600 text-white rounded-3xl p-12 text-center">
          <h3 className="text-4xl md:text-5xl font-bold mb-4">
            ¿TIENES UN PROYECTO EN MENTE?
          </h3>
          <p className="text-2xl md:text-3xl font-light mb-8">
            CONSTRUYAMOS ALGO GRANDE JUNTOS
          </p>

          <motion.a
            href="#contact"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block bg-white text-emerald-700 font-bold text-xl px-12 py-5 rounded-full hover:bg-emerald-50 transition-all shadow-2xl"
          >
            Contrátame
          </motion.a>
        </div>
      </div>
    </section>
  );
}