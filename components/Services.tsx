'use client';

import { motion } from 'framer-motion';
import { MdWeb, MdCode,MdInsights, MdSettingsSuggest, MdBrush, MdTrendingUp  } from "react-icons/md";

export default function Services() {
  const services = [
    {
      title: "Desarrollo de Landing Pages de Alta Conversión",
      desc: "Diseño y programación de páginas de aterrizaje (One'Page) enfocadas 100% en la captura de leads o ventas directas.Combino metodologías de UX Research para guiar al usuario hacia la acción.",
      icon: MdWeb // Icono de página web[cite: 1]
    },
    {
      title: "Creación de MVPs y Aplicaciones Web Full-Stack",
      desc: "Desarrollo integral de Productos Mínimos Viables (MVPs) y aplicaciones web a la medida des la idea hasta el despliegue.",
      icon: MdCode // Icono de desarrollo de software / código
    },
    {
      title: "Consultoría y Auditoría de Optimización de Conversión (UX/CRO)",
      desc: "Análisis técnico y de usabilidad de tu plataforma web actual para identificar por qué estas perdiendo clientes. Descubre exactamente en que parte de tu web están abandonando tus usuarios.",
      icon: MdInsights // Icono de análisis, datos y analíticas
    },
    {
      title: "Automatización de Marketing e Integración de APIs (Back'End)",
      desc: "Desarrollo de microservicios y scripts personalizados con Python (FastAPI/Flask) para conectar tu sitio web con tus herramientas de negocio. Automatizo la sincronización de leads hacia tu CRM.",
      icon: MdSettingsSuggest // Icono de engranajes/procesos automatizados
    },
    {
      title: "Diseño de Interfaces (UI) y Prototipado Interactivo",
      desc: "Diseño visual y funcional de aplicaciones y plataformas Web antes de escribir la primera línea de código. Certificado por Google UX, creo sistemas de diseño modernas, flujos de usuario lógicos y prototipos interactivos de alta fidelidad.",
      icon: MdBrush // Icono de pincel/diseño visual
    },
    {
      title: "Estrategia de Crecimiento Digital y Tráfico Pago (Meta Ads)",
      desc: "Diseño, ejecución y optimización de campañas publicitarias en Facebook, Instagram y WhatsApp, avalado como Meta Certified Digital Marketing Associate. Diseño embudos de marketing completos basados en el comportamiento del consumidor.",
      icon: MdTrendingUp // Icono de crecimiento/tendencia hacia arriba
    },
  ];

  const workflow = [
    { num: "01", title: "Planificación", desc: "Entender tus metas, analizar tus requerimientos y crear una estrategia sólida." },
    { num: "02", title: "Investigación", desc: "Investigación de mercado, competencia y creación de user personas." },
    { num: "03", title: "Prototipado", desc: "Crear estructura y diseño inicial en wireframes y mockups." },
    { num: "04", title: "Diseño", desc: "Diseñar el estilo visual completo en la marca y UI." },
    { num: "05", title: "Desarrollo", desc: "Construir el website con código limpio y responsive." },
    { num: "06", title: "Pruebas", desc: "Pruebas para detectar errores, usabilidad y optimización." },
    { num: "07", title: "Lanzamiento", desc: "Implementar en el servidor y hacer visible en internet." },
    { num: "08", title: "Soporte", desc: "Brindar ayuda continua y hacer mejoras según sea necesario." },
  ];

  return (
    <section className="bg-zinc-100 py-16 text-white" id="services">   {/* ← Fondo más oscuro */}
      <div className="container mx-auto px-6">
        {/* Título Superior */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-emerald-400">Servicios y Flujo</h2>
          <h3 className="text-4xl font-bold mt-1 text-black">de Trabajo</h3>
          <div className="w-24 h-1 bg-emerald-500 mx-auto mt-6" />
        </div>

        {/* Servicios Grid - Más compacto */}
        <div className="mb-20">
          <h4 className="text-2xl font-semibold mb-8 text-center lg:text-left text-black">Lo que Hago</h4>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              return (
              <motion.div
                key={index}
                whileHover={{ y: -6 }}
                className="bg-zinc-200 border border-zinc-200 hover:border-emerald-500/50 rounded-3xl p-6 hover:shadow-2xl transition-all group h-full"
              >
              <div className="w-12 h-12 bg-black rounded-2xl mb-5 group-hover:bg-emerald-900/50 transition-colors">
                <IconComponent className="text-5xl text-emerald-400 group-hover:text-emerald-300 group-hover:scale-110 transition-all duration-300" />
              </div>
                <h5 className="font-semibold text-lg mb-3 text-emerald-500">{service.title}</h5>
                <p className="text-black font-semibold text-sm leading-relaxed">{service.desc}</p>
              </motion.div>
              );
            })}
          </div>
        </div>

        {/* Flujo de Trabajo */}
        <div>
          <h4 className="text-3xl font-bold mb-10 text-center text-black">Mi Flujo de Trabajo</h4>
          
          <div className="relative max-w-5xl mx-auto">
            <div className="absolute top-7 left-0 right-0 h-0.5 bg-gradient-to-r from-emerald-500/30 via-emerald-500 to-emerald-500/30 hidden md:block" />

            <div className="grid md:grid-cols-8 gap-6 md:gap-4 relative">
              {workflow.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.07 }}
                  className="flex flex-col items-center text-center"
                >
                  <div className="w-14 h-14 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xl font-bold z-10 mb-3 shadow-lg">
                    {step.num}
                  </div>
                  <h6 className="font-semibold mb-1.5 text-zinc-700">{step.title}</h6>
                  <p className="text-xs text-zinc-500 max-w-[135px] leading-tight">{step.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}