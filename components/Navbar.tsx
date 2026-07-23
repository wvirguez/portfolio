import Link from "next/link";
import Image from "next/image";

const Navbar = () => {
    return (
        <header>
            <nav className='bg-black text-white px-8 md:px-16 lg:px-12'>
         <div className='container py-2 flex justify-end md:justify-between items-center'>    
           <div className='text-2x1 font-bold hidden md:inline'> W.virguez</div>
           <div className='space-x-6'>
              <a href="#home" className='hover:text-gray-400'>Home</a>
              <a href="#about" className='hover:text-gray-400'>Acerca de Mi</a>
              <a href="#services" className='hover:text-gray-400'>Servicios</a>
              <a href="#projects" className='hover:text-gray-400'>Mis Proyectos</a>
              <a href="#contacto" className='hover:text-gray-400'>Contacto</a>
              <button className='bg-emerald-400 text-black font-bold hidden md:inline
            trasform transition-transform duration-300 hover:scale-105 px-4 py-2 rounded-full'>Contactame</button>
            </div>
          </div>
        </nav>
        </header>
    )
}

export default Navbar
