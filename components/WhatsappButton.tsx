'use client';

import { SiWhatsapp } from "react-icons/si";

export default function WhatsappButton() {
  const phoneNumber = "584129975253"; // ← Cambia por tu número real (sin + ni espacios)

  const handleClick = () => {
    const message = "Hola Vladimir, vi tu portafolio y me gustaría hablar sobre un proyecto.";
    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-8 right-8 z-50 bg-green-500 hover:bg-green-600 text-white w-16 h-16 rounded-full flex items-center justify-center shadow-2xl transition-all hover:scale-110 active:scale-95"
      aria-label="Contactar por WhatsApp"
    >
      <SiWhatsapp size={32} />
    </button>
  );
}