'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { FaWordpress, FaFigma } from "react-icons/fa";
import { SiPostgresql } from "react-icons/si";
import { FcCellPhone } from "react-icons/fc";
import { AiTwotoneMail } from "react-icons/ai";
import { CiLocationOn } from "react-icons/ci";
import { FaLocationDot } from "react-icons/fa6";

export default function Skills() {
  const skills = [
    { 
      name: "WordPress", 
      icon: <FaWordpress size={42} color="#0073AA" /> },
    { 
      name: "Figma", 
      icon: <FaFigma size={42} /> },
    { 
      name: "Photoshop",  
      icon: "/icons/photoshop.png" },     //SI
    { 
      name: "Illustrator", 
      icon: "/icons/illustrator.png" },  //NO
    { 
      name: "WooCommerce",     
      icon: "/icons/woocom_1.png" },   //SI
    { 
      name: "Canva", 
      icon: "/icons/canva.png" },        //NO
    { 
      name: "HighLevel", 
      icon: "/icons/highlevel_2.png" },   // SI
    { 
      name: "React", 
      icon: "/icons/react_1.png" },     //SI
    { 
      name: "Agentic AI", 
      icon: "/icons/agentic_2.png" },   //SI
    { 
      name: "Python", 
      icon: "/icons/python.png" },   //NO
    { 
      name: "Full-Stack", 
      icon: "/icons/fullstack_1.png" },  //SI
    { 
      name: "PostgreSQL", 
      icon: <SiPostgresql size={42} color="#0073AA" /> },

  ];

  return (
    <section className="py-10 bg-base-100 border-t border-b border-base-200">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Sidebar - Contacto */}
          <div className="lg:col-span-3">
            <h4 className="text-lg font-bold mb-5 flex items-center gap-3">
              <span className="inline-block w-1 h-6 bg-emerald-500 rounded-full" />
              Contacto
            </h4>
            
            <div className="space-y-5 font-bold text-sm md:text-base-content/90">
              <div className="flex gap-3">
                <span className="text-lg"><FcCellPhone size={24} color="#1CF780" /></span>
                <div>Teléfono 1:  +58-4129975253</div>
              </div>
              <div className="flex gap-3">
                <span className="text-lg"><AiTwotoneMail size={24} color="#1CF780" /></span>
                <div>Email: wvirguezp@gmail.com</div>
              </div>
              <div className="flex gap-3">
                <span className="text-lg"><FaLocationDot size={24} color="#1CF780" /></span>
                <div>Ubicación: Caracas, Venezuela</div>
              </div>
            </div>
          </div>

          {/* Separador Vertical */}
          <div className="hidden lg:flex lg:col-span-1 justify-center pt-4">
            <div className="w-[3px] h-[260px] bg-gradient-to-b from-emerald-500/30 via-emerald-500 to-emerald-500/30 rounded-full" />
          </div>

          {/* Skills Area */}
          <div className="lg:col-span-8">
            <h4 className="text-lg font-bold mb-5">
              <span className="inline-block mr-3 w-1 h-6 bg-emerald-500 rounded-full" />
              Habilidades Técnicas</h4>
            
            <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
              {skills.map((skill, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.03 }}
                  whileHover={{ 
                    scale: 1.08, 
                    y: -6,
                    transition: { duration: 0.2 }
                  }}
                  className="group bg-base-200 hover:bg-white border border-base-300 hover:border-emerald-400 h-28 flex flex-col items-center justify-center rounded-2xl cursor-pointer shadow-sm hover:shadow-xl relative z-10"
                >
                 <div className="mb-3 transition-transform group-hover:scale-110 flex items-center justify-center h-16 w-16">
                    {typeof skill.icon === 'string' ? (
                      <Image
                        src={skill.icon}
                        alt={skill.name}
                        width={64}
                        height={64}
                        style={{ width: 'auto', height: 'auto' }}
                      />
                    ) : (
                      skill.icon
                    )}
                  </div>
                  <span className="text-xs font-bold text-center px-3 leading-tight">
                    {skill.name}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}