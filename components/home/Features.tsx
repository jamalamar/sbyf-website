'use client';

import { motion } from 'framer-motion';
import { 
  Shield, 
  Rocket, 
  Users, 
  TrendingUp,
  Award,
  Globe2,
  CheckCircle
} from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: "Calidad Garantizada",
    description: "Cumplimos con todos los estándares y certificaciones internacionales",
    gradient: "from-blue-400 to-cyan-400",
    benefits: ["ISO 9001", "HACCP", "FDA Approved"]
  },
  {
    icon: Rocket,
    title: "Lanzamiento Rápido",
    description: "De la idea al mercado en tiempo récord con nuestra metodología ágil",
    gradient: "from-purple-400 to-pink-400",
    benefits: ["3-6 meses", "Proceso ágil", "MVP rápido"]
  },
  {
    icon: Users,
    title: "Equipo Experto",
    description: "Profesionales especializados en cada área del desarrollo de bebidas",
    gradient: "from-orange-400 to-red-400",
    benefits: ["15+ años experiencia", "50+ expertos", "Soporte 24/7"]
  },
  {
    icon: Globe2,
    title: "Alcance Global",
    description: "Red de distribución nacional e internacional para tu producto",
    gradient: "from-green-400 to-emerald-400",
    benefits: ["32 estados", "15 países", "100+ distribuidores"]
  },
  {
    icon: TrendingUp,
    title: "Crecimiento Escalable",
    description: "Infraestructura lista para crecer con tu negocio",
    gradient: "from-indigo-400 to-purple-400",
    benefits: ["Producción flexible", "Expansión gradual", "ROI optimizado"]
  },
  {
    icon: Award,
    title: "Reconocimiento",
    description: "Marcas premiadas y reconocidas en la industria",
    gradient: "from-yellow-400 to-orange-400",
    benefits: ["20+ premios", "Casos de éxito", "Testimonios reales"]
  }
];

export default function Features() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Glass-style gradient background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-400 via-blue-400 to-purple-400 opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-tr from-pink-400 via-purple-400 to-indigo-400 opacity-15" />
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
              ¿Por qué elegir SByF?
            </h2>
            <div className="glass-light rounded-2xl px-6 py-3 inline-block">
              <p className="text-xl text-gray-800">
                Ventajas competitivas que marcan la diferencia en tu proyecto
              </p>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="group relative"
            >
              {/* Glass card with enhanced effect */}
              <div className="relative h-full">
                {/* Gradient border effect */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} rounded-2xl opacity-30 blur-xl`} />
                
                {/* Main glass card */}
                <div className="relative glass-light rounded-2xl p-6 h-full border-2 border-white/40 shadow-2xl hover:bg-white/80 transition-all duration-300">
                  {/* Glass icon container */}
                  <div className="mb-4">
                    <div className={`inline-flex p-3 rounded-xl glass bg-gradient-to-br ${feature.gradient} shadow-xl`}>
                      <feature.icon className="w-6 h-6 text-white drop-shadow" />
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-gray-800 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-700 mb-4">
                    {feature.description}
                  </p>

                  {/* Benefits with glass badges */}
                  <div className="space-y-2">
                    {feature.benefits.map((benefit, idx) => (
                      <div key={idx} className="flex items-center">
                        <div className="glass rounded-lg p-1 mr-2">
                          <CheckCircle className="w-4 h-4 text-white" />
                        </div>
                        <span className="text-sm text-gray-700">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA with glass effect */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-16"
        >
          <div className="glass-light rounded-2xl px-8 py-4 inline-block">
            <p className="text-lg text-gray-800 font-medium">
              Descubre cómo podemos ayudarte a crear la próxima bebida exitosa
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}