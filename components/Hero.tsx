'use client';

import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative flex items-center bg-[#0a0a0a] overflow-hidden min-h-[100dvh]">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0a] via-[#0a0a0a] to-emerald-950" />
      
      {/* Subtle green accent */}
      <div className="absolute left-0 top-0 w-1/2 h-full bg-gradient-to-r from-emerald-500/10 to-transparent" />

      <div className="container mx-auto px-6 py-6 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        {/* Left Content */}
        <div className="space-y-8 max-w-2xl">
          <h1 className="text-5xl md:text-5xl font-bold leading-tight text-white">
            Hola, soy <span className="text-emerald-400">Vladimir Virgüez</span>
          </h1>

          <h2 className="text-4xl md:text-3xl font-semibold leading-tight text-white">
            Desarrollador Web Full Stack<br />
            Diseñador UX/UI y Meta Digital Marketing Certified.
          </h2>

          <p className="text-xl text-gray-300 max-w-lg">
            Creo Sitios Web modernos, rápidos, responsivos y fáciles de usar 
            que ayudan a las empresas a crecer en línea.
          </p>

          <p className="text-5xl  font-tangerine font-light italic text-emerald-600">
             &quot;Creando Experiencias Digitales&quot;
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 pt-4">
            <a 
              href="#contacto" 
              className="btn btn-lg bg-emerald-400 hover:bg-emerald-600 text-black font-semibold border-none px-8 rounded-full"
            >
              Contáctame
            </a>
            
            <a 
              href="#about" 
              className="btn btn-lg bg-emerald-400 hover:bg-emerald-600 text-black font-semibold border-none px-8 rounded-full"
            >
              Acerca de mí
            </a>
          </div>
        </div>

        {/* Right Side - Profile Photo */}
        <div className="flex justify-center lg:justify-end relative lg:min-h-[100dvh] items-center">
          <div className="relative">
            <div className="w-[380px] md:w-[420px] h-[650px] lg:w-[460px] aspect-[4/5] overflow-hidden rounded-3xl border-4 border-emerald-500/20">
              <Image
                src="/images/imagen-hero.png"   // ← Cambia esta ruta por tu foto
                alt="Vladimir Virgüez - Desarrollador Full-Stack y Diseñador UX/UI"
                fill
                className="object-cover"
                priority
                quality={85}
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            {/* Optional decorative glow */}
            <div className="absolute -inset-8 bg-emerald-400/10 blur-3xl -z-10 rounded-[3rem]" />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      
    </section>
  );
}