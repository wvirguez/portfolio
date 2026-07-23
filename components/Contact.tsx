'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Send } from 'lucide-react';

export default function Contact() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const faqs = [
    {
      q: "¿Cuánto tiempo toma completar un Sitio Web?",
      a: "Depende del proyecto. Un Sitio Web Básico toma entre 5-7 días mientras que un Sitio Web completo toma entre 2-4 semanas."
    },
    {
      q: "¿Ofrecen Revisiones?",
      a: "Sí, ofrecemos revisiones ilimitadas hasta que usted esté 100% satisfecho."
    },
    {
      q: "¿Qué Plataforma Usas?",
      a: "Trabajo con Next.js, WordPress y dependiendo del Backend uso Python + FastAPI porque son herramientas poderosas, flexibles y fácil de manejar."
    },
    {
      q: "¿Proporcionas soporte post-entrega?",
      a: "Sí, proporciono 30 días de soporte gratis después de que el proyecto ha sido entregado."
    },
    {
      q: "¿Mi sitio Web será compatible con SEO?",
      a: "Absolutamente. Sigo las mejores prácticas de SEO On-Page para ayudar a que tu sitio Web se posicione mejor."
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      phone: formData.get('phone'),
      subject: formData.get('subject'),
      message: formData.get('message'),
    };

    try {
      const res = await fetch('/app/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        alert("✅ ¡Mensaje enviado con éxito! Te contactaré pronto.");
        e.currentTarget.reset();
      } else {
        alert("❌ Hubo un error. Por favor intenta de nuevo.");
      }
    } catch (error) {
      alert("❌ Error de conexión. Inténtalo más tarde.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contacto" className="bg-zinc-100 py-8">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 max-w-6xl mx-auto">
          {/* Preguntas Frecuentes - Accordion */}
          <div>
            <div className="mb-8">
              <h2 className="text-3xl font-bold">Preguntas Frecuentes</h2>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="bg-black rounded-3xl overflow-hidden border border-zinc-200"
                >
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full px-8 py-5 text-emerald-500 text-left flex justify-between items-center hover:bg-zinc-100 hover:text-emerald-500 hover:border border-emerald-500  transition"
                  >
                    <span className="font-medium pr-6">{faq.q}</span>
                    <ChevronDown 
                      className={`transition-transform flex-shrink-0 ${openIndex === index ? 'rotate-180' : ''}`} 
                    />
                  </button>
                  
                  <AnimatePresence>
                    {openIndex === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="px-8 pb-8 text-white leading-relaxed border-t">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>

          {/* Formulario Get In Touch */}
          <div>
            <div className="mb-8">
              <h2 className="text-3xl font-bold">Ponte en Contacto</h2>
              
            </div>

            <div className="bg-white rounded-3xl p-10 shadow-sm border border-zinc-100">
              <form onSubmit={handleSubmit} className="space-y-3">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold mb-2 text-zinc-700">Nombre Completo</label>
                    <input 
                       name= "name" 
                       type="text"
                       required  
                       className="w-full px-6 py-2 bg-zinc-50 border border-zinc-200 rounded-2xl focus:outline-none focus:border-emerald-500" 
                       placeholder="Su Nombre..." />
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-2 text-zinc-700">Direcci&oacute;n de Email</label>
                    <input 
                       name="email" 
                       type="email"
                       required 
                       className="w-full px-6 py-2 bg-zinc-50 border border-zinc-200 rounded-2xl focus:outline-none focus:border-emerald-500" 
                       placeholder="Su Email..." />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold mb-2 text-zinc-700">N&uacute;mero de Tel&eacute;fono</label>
                  <input  
                     name="phone" 
                     type="tel" 
                     className="w-full px-6 py-2 bg-zinc-50 border border-zinc-200 rounded-2xl focus:outline-none focus:border-emerald-500" 
                     placeholder="Su Teléfono..." />
                </div>

                <div>
                  <label className="block text-sm font-bold mb-2 text-zinc-700">Asunto</label>
                  <input 
                     name="subject" 
                     type="text" 
                     className="w-full px-6 py-2 bg-zinc-50 border border-zinc-200 rounded-2xl focus:outline-none focus:border-emerald-500" 
                     placeholder="Su Asunto..." />
                </div>

                <div>
                  <label className="block text-sm font-bold mb-2 text-zinc-700">Your Message</label>
                  <textarea 
                     name="message" 
                     rows={4} 
                     className="w-full px-6 py-2 bg-zinc-50 border border-zinc-200 rounded-3xl focus:outline-none focus:border-emerald-500 resize-y" 
                     placeholder="Su Mensaje..." />
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={isSubmitting}
                  type="submit"
                  className="w-full bg-emerald-500 text-black hover:bg-black hover:text-emerald-500 font-semibold py-5 rounded-2xl transition flex items-center justify-center gap-3 text-lg"
                >
                  {isSubmitting ? "Enviando..." : "ENVIAR MENSAJE"}
                  <Send size={22} />
                </motion.button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}