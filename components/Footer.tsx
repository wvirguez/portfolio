'use client';

import Image from 'next/image';
import { FaFacebook, FaInstagram, FaGithub, FaLinkedin } from 'react-icons/fa';
import { RiTwitterXLine } from "react-icons/ri";

export default function Footer() {
  return (
    <footer className="bg-zinc-950 text-white py-16">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-12 gap-12">
          {/* Columna 1 - Información Personal */}
          <div className="md:col-span-4">
            <div className="w-16 h-16 bg-white rounded-full mx-auto md:mx-0 mb-6 flex items-center justify-center text-4xl font-bold text-zinc-950">
              V
            </div>
            
            <h3 className="text-2xl font-bold mb-2">Vladimir Virgüez</h3>
            <p className="text-zinc-400 mb-6 leading-tight">
              UX/UI Designer • Full-Stack Developer<br />
              Meta Marketing Digital Certificado
            </p>

            <div>
              <p className="text-sm text-zinc-500 mb-4">Redes Sociales</p>
              <div className="flex gap-4">
                <a href="https://twitter.com/tuusuario" target="_blank" className="w-10 h-10 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 rounded-2xl flex items-center justify-center transition-all hover:scale-110">
                  <RiTwitterXLine size={22} />
                </a>
                <a href="https://facebook.com/in/tuusuario" target="_blank" className="w-10 h-10 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 rounded-2xl flex items-center justify-center transition-all hover:scale-110">
                  <FaFacebook size={22} />
                </a>
                <a href="https://linkedin.com/" target="_blank" className="w-10 h-10 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 rounded-2xl flex items-center justify-center transition-all hover:scale-110">
                  <FaLinkedin size={22} />
                </a>
                <a href="https://instagram.com/tuusuario" target="_blank" className="w-10 h-10 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 rounded-2xl flex items-center justify-center transition-all hover:scale-110">
                  <FaInstagram size={22} />
                </a>
                <a href="https://github.com/tuusuario" target="_blank" className="w-10 h-10 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 rounded-2xl flex items-center justify-center transition-all hover:scale-110">
                  <FaGithub size={22} />
                </a>
              </div>
            </div>
          </div>

          {/* Columna 2 - Enlaces Rápidos */}
          <div className="md:col-span-2">
            <h4 className="font-semibold mb-6 text-emerald-400">Enlaces Rápidos</h4>
            <ul className="space-y-3 text-zinc-400">
              <li><a href="#about" className="hover:text-white transition">Acerca de Mí</a></li>
              <li><a href="#servicios" className="hover:text-white transition">Servicios</a></li>
              <li><a href="#proyectos" className="hover:text-white transition">Proyectos</a></li>
              <li><a href="#contact" className="hover:text-white transition">Contacto</a></li>
            </ul>
          </div>

          {/* Columna 3 - Servicios */}
          <div className="md:col-span-3">
            <h4 className="font-semibold mb-6 text-emerald-400">Servicios</h4>
            <ul className="space-y-3 text-zinc-400">
              <li>Wordpress Website</li>
              <li>E-commerce Website</li>
              <li>Landing Page Design</li>
              <li>Speed Optimization</li>
              <li>Website Maintenance</li>
            </ul>
          </div>

          {/* Columna 4 - Trabajemos Juntos */}
          <div className="md:col-span-3">
            <h4 className="font-semibold mb-6 text-emerald-400">Trabajemos Juntos</h4>
            <p className="text-zinc-400 mb-8 leading-tight">
              ¿Tienes un Proyecto en mente?<br />
              Vamos a crear algo asombroso juntos
            </p>

            <a 
              href="#contact"
              className="inline-block bg-emerald-500 hover:bg-emerald-400 text-zinc-900 font-semibold px-10 py-4 rounded-full transition-all active:scale-95"
            >
              Contrátame
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-zinc-800 mt-16 pt-8 text-center text-zinc-500 text-sm">
          © 2026 Vladimir Virgüez. Todos los derechos Reservados.
        </div>
      </div>
    </footer>
  );
}