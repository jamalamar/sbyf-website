'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import AnimatedGradientText from '@/components/magicui/animated-gradient-text';
import ShimmerButton from '@/components/magicui/shimmer-button';
import { cn } from '@/lib/utils';
import { ChevronRight } from 'lucide-react';

export default function Hero() {
  const t = useTranslations('hero');
  const params = useParams();
  const locale = params.locale as string;

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Multi-layer gradient background for depth */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-400 via-purple-400 to-pink-400 opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-tr from-cyan-400 via-blue-400 to-indigo-400 opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-bl from-purple-400 via-pink-300 to-orange-300 opacity-20" />
      </div>

      {/* Floating glass orbs for depth */}
      <div className="absolute inset-0">
        <motion.div 
          animate={{
            y: [0, -30, 0],
            x: [0, 20, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-20 left-20 w-72 h-72 rounded-full glass opacity-30"
        />
        <motion.div 
          animate={{
            y: [0, 40, 0],
            x: [0, -30, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-40 right-20 w-96 h-96 rounded-full glass opacity-20"
        />
        <motion.div 
          animate={{
            y: [0, -20, 0],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute bottom-20 left-1/2 w-80 h-80 rounded-full glass opacity-25"
        />
      </div>

      <div className="container relative z-10 px-4 md:px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-5xl mx-auto"
        >
          {/* Glass card container */}
          <div className="glass-gradient rounded-3xl p-8 md:p-12 lg:p-16">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="mb-8 flex justify-center"
            >
              <div className="glass rounded-full px-6 py-3">
                <span className="flex items-center gap-2 font-medium text-white">
                  ✨ Innovación en Bebidas
                  <ChevronRight className="w-4 h-4" />
                </span>
              </div>
            </motion.div>

            {/* Main heading */}
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl lg:text-7xl font-bold mb-6 text-white drop-shadow-2xl"
            >
              {t('title')}
            </motion.h1>

            {/* Subtitle with glass background */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-12 max-w-3xl mx-auto"
            >
              <div className="glass-light rounded-2xl px-6 py-4 inline-block">
                <p className="text-xl lg:text-2xl text-gray-800">
                  {t('subtitle')}
                </p>
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Link href={`/${locale}/contact`}>
                <button className="group px-8 py-4 glass border-2 border-white/30 text-white rounded-2xl font-semibold shadow-2xl hover:bg-white/20 transition-all duration-300 hover:scale-105 active:scale-95">
                  <span className="flex items-center gap-2">
                    {t('cta')}
                    <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </button>
              </Link>
              
              <Link href={`/${locale}/process`}>
                <button className="group px-8 py-4 glass-light text-gray-800 rounded-2xl font-semibold shadow-2xl hover:bg-white/80 transition-all duration-300 hover:scale-105 active:scale-95">
                  <span className="flex items-center gap-2">
                    {t('ctaSecondary')}
                    <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </button>
              </Link>
            </motion.div>
          </div>

          {/* Stats with glass cards */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[
              { number: "100+", label: "Productos Desarrollados" },
              { number: "50+", label: "Marcas Exitosas" },
              { number: "15+", label: "Años de Experiencia" }
            ].map((stat, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05, y: -5 }}
                className="glass-light rounded-2xl p-6 shadow-2xl"
              >
                <div className="text-3xl font-bold text-gray-800">
                  {stat.number}
                </div>
                <div className="text-gray-600 mt-2">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}