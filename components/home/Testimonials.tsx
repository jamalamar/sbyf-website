'use client';

import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { useState } from 'react';

const testimonials = [
  {
    id: 1,
    name: "Carlos Mendoza",
    role: "CEO, Bebidas Artesanales MX",
    content: "SByF transformó completamente nuestra visión en realidad. Su experiencia en formulación y distribución fue clave para nuestro éxito.",
    rating: 5,
    image: "CM",
    gradient: "from-blue-400 to-purple-400"
  },
  {
    id: 2,
    name: "Ana García",
    role: "Fundadora, Kombucha Vida",
    content: "El equipo de SByF nos ayudó desde la conceptualización hasta la exportación. Su conocimiento del mercado es invaluable.",
    rating: 5,
    image: "AG",
    gradient: "from-purple-400 to-pink-400"
  },
  {
    id: 3,
    name: "Roberto Silva",
    role: "Director, Cervezas del Valle",
    content: "Gracias a SByF, logramos escalar nuestra producción y entrar a nuevos mercados. Su apoyo integral marcó la diferencia.",
    rating: 5,
    image: "RS",
    gradient: "from-orange-400 to-red-400"
  }
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Glass-style gradient background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-400 via-purple-400 to-pink-400 opacity-15" />
        <div className="absolute inset-0 bg-gradient-to-tr from-blue-400 via-cyan-400 to-green-400 opacity-10" />
      </div>

      <div className="container relative z-10 px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          {/* Glass header card */}
          <div className="glass-gradient rounded-3xl p-8 max-w-4xl mx-auto">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-white drop-shadow-lg">
              Lo que dicen nuestros clientes
            </h2>
            <div className="glass-light rounded-2xl px-6 py-3 inline-block">
              <p className="text-xl text-gray-800">
                Historias de éxito de marcas que confiaron en nosotros
              </p>
            </div>
          </div>
        </motion.div>

        <div className="max-w-5xl mx-auto">
          {/* Testimonial Cards with Glass Effect */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className={`relative cursor-pointer ${
                  activeIndex === index ? 'z-10' : 'z-0'
                }`}
                onClick={() => setActiveIndex(index)}
              >
                {/* Glass card */}
                <div className={`glass-light rounded-2xl p-6 h-full border-2 transition-all duration-300 ${
                  activeIndex === index 
                    ? 'border-white/60 shadow-2xl bg-white/80' 
                    : 'border-white/40 hover:border-white/50'
                }`}>
                  {/* Quote Icon */}
                  <div className="glass rounded-xl p-2 w-fit mb-4">
                    <Quote className="w-6 h-6 text-white" />
                  </div>
                  
                  {/* Avatar */}
                  <div className="flex items-center mb-4">
                    <div className={`glass bg-gradient-to-br ${testimonial.gradient} rounded-full w-12 h-12 flex items-center justify-center text-white font-bold mr-4 shadow-xl`}>
                      {testimonial.image}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800">{testimonial.name}</h3>
                      <p className="text-sm text-gray-600">{testimonial.role}</p>
                    </div>
                  </div>

                  {/* Rating */}
                  <div className="flex mb-3">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>

                  {/* Content */}
                  <p className="text-gray-700 leading-relaxed">
                    "{testimonial.content}"
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Dots Indicator with Glass Effect */}
          <div className="flex justify-center mt-8 gap-2 md:hidden">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`transition-all duration-300 rounded-full ${
                  activeIndex === index
                    ? 'w-8 h-2 glass bg-white/50'
                    : 'w-2 h-2 glass-light'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Stats Section with Glass Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {[
            { number: "98%", label: "Clientes Satisfechos", gradient: "from-blue-400 to-purple-400" },
            { number: "200+", label: "Proyectos Completados", gradient: "from-purple-400 to-pink-400" },
            { number: "50+", label: "Marcas Activas", gradient: "from-pink-400 to-orange-400" },
            { number: "4.9", label: "Calificación Promedio", gradient: "from-orange-400 to-yellow-400" }
          ].map((stat, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="text-center"
            >
              <div className="glass-light rounded-2xl p-6 border-2 border-white/40 shadow-xl">
                <div className={`text-3xl md:text-4xl font-bold bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent`}>
                  {stat.number}
                </div>
                <div className="text-sm text-gray-700 mt-2">{stat.label}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}