'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

export default function AboutMe() {
  return (
    <section id="about" className="py-16 bg-[#0a0a0a] text-white">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Imagen Izquierda */}
          <div className="flex justify-center lg:justify-start">
            <div className="relative">
              <div className="w-80 lg:w-[380px] aspect-[4/5] rounded-3xl overflow-hidden border-4 border-emerald-500/30 shadow-2xl">
                <Image
                  src="/images/imagen_about.png"
                  alt="Vladimir Virgüez"
                  width={400}
                  height={300}
                  className="object-contain"
                  priority
                />
              </div>
            </div>
          </div>

          {/* Contenido Derecho */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 bg-emerald-500/10 text-emerald-400 px-5 py-2 rounded-full text-2xl font-medium">
              Acerca de Mí
            </div>

            <h2 className="text-4xl lg:text-5xl font-bold leading-tight">
              Un Creativo y Profesional<br />
              <span className="text-emerald-400">Desarrollador Web</span>
            </h2>

            <div className="text-[17px] text-gray-300 space-y-4">
              <p>
                Soy un apasionado desarrollador full-stack especializado en crear 
                experiencias digitales modernas, rápidas y centradas en el usuario.
              </p>
              <p>
                Combino desarrollo robusto, diseño UX/UI intuitivo y estrategias de 
                marketing digital para ayudar a las empresas a crecer en el mundo online.
              </p>
            </div>

            {/* Progress Bars - Más compacto */}
            <div className="space-y-5 pt-2">
              <div>
                <div className="flex justify-between text-sm mb-1.5">
                  <span>Desarrollo Web</span>
                  <span>95%</span>
                </div>
                <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                  <div className="h-full w-[95%] bg-emerald-400 rounded-full" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm mb-1.5">
                  <span>Diseño UX/UI</span>
                  <span>90%</span>
                </div>
                <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                  <div className="h-full w-[90%] bg-emerald-400 rounded-full" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm mb-1.5">
                  <span>Marketing Digital</span>
                  <span>85%</span>
                </div>
                <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                  <div className="h-full w-[85%] bg-emerald-400 rounded-full" />
                </div>
              </div>

              {/* Nuevo Skill */}
              <div>
                <div className="flex justify-between text-sm mb-1.5">
                  <span>Desarrollo de Agentes IA</span>
                  <span>88%</span>
                </div>
                <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                  <div className="h-full w-[88%] bg-emerald-400 rounded-full" />
                </div>
              </div>
            </div>

            {/* Botón */}
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-3 bg-emerald-400 hover:bg-emerald-500 text-black font-semibold px-8 py-3.5 rounded-full transition-colors mt-4 text-base"
            >
              Leer mi historia completa
              <span className="text-xl">→</span>
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
}