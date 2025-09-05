'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { Phone, Zap, Check, ArrowRight } from 'lucide-react';

export default function CTASection() {
  const t = useTranslations('cta');
  const params = useParams();
  const locale = params.locale as string;

  const trustIndicators = [
    { icon: Check, text: "Consulta gratuita" },
    { icon: Check, text: "Respuesta en 24h" },
    { icon: Check, text: "Sin compromiso" },
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Glass-style gradient background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-400 via-amber-400 to-yellow-400 opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-tr from-pink-400 via-orange-400 to-red-400 opacity-15" />
      </div>

      {/* Floating glass orbs */}
      <motion.div 
        animate={{
          y: [0, -20, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-10 right-20 w-64 h-64 rounded-full glass opacity-20"
      />
      <motion.div 
        animate={{
          y: [0, 30, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute bottom-10 left-20 w-48 h-48 rounded-full glass opacity-25"
      />

      <div className="container relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          {/* Main glass card */}
          <div className="glass-gradient rounded-3xl p-8 md:p-12 lg:p-16 text-center border-2 border-white/40 shadow-2xl">
            {/* Animated Icon */}
            <motion.div 
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, type: "spring" }}
              className="mb-8 flex justify-center"
            >
              <div className="glass bg-gradient-to-br from-amber-400 to-orange-400 rounded-2xl p-4 shadow-2xl">
                <Zap className="w-12 h-12 text-white drop-shadow" />
              </div>
            </motion.div>

            {/* Heading */}
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl lg:text-5xl font-bold mb-6 text-white drop-shadow-lg"
            >
              {t('ready')}
            </motion.h2>
            
            {/* Description with glass background */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-10 max-w-2xl mx-auto"
            >
              <div className="glass-light rounded-2xl px-6 py-4 inline-block">
                <p className="text-lg md:text-xl text-gray-800 leading-relaxed">
                  {t('description')}
                </p>
              </div>
            </motion.div>
            
            {/* CTA Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Link href={`/${locale}/contact`}>
                <button className="group px-8 py-4 glass bg-gradient-to-r from-amber-500/80 to-orange-500/80 border-2 border-white/30 text-white rounded-2xl font-semibold shadow-2xl hover:from-amber-500 hover:to-orange-500 transition-all duration-300 hover:scale-105 active:scale-95">
                  <span className="flex items-center gap-2">
                    {t('button')}
                    <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                  </span>
                </button>
              </Link>
              
              <a href={`tel:+525551234567`}>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="group inline-flex items-center justify-center px-8 py-4 glass-light border-2 border-white/40 text-gray-800 font-semibold rounded-2xl shadow-2xl hover:bg-white/80 transition-all duration-300"
                >
                  <Phone className="mr-3 w-5 h-5 text-amber-600 group-hover:rotate-12 transition-transform" />
                  <span className="text-lg">Llamar ahora</span>
                </motion.button>
              </a>
            </motion.div>

            {/* Trust indicators with glass badges */}
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-12 pt-8 border-t border-white/20"
            >
              <div className="flex flex-wrap justify-center gap-6">
                {trustIndicators.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.1 * index }}
                    className="glass rounded-xl px-4 py-2 flex items-center gap-2"
                  >
                    <item.icon className="w-5 h-5 text-green-400" />
                    <span className="text-sm text-white font-medium">{item.text}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}