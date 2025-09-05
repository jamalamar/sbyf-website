'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { BentoCard, BentoGrid } from '@/components/magicui/bento-grid';
import { 
  Beaker, 
  Lightbulb, 
  Target, 
  Package, 
  Globe, 
  TrendingUp,
  ArrowRight
} from 'lucide-react';

export default function ProcessOverview() {
  const t = useTranslations('process');
  const params = useParams();
  const locale = params.locale as string;

  const features = [
    {
      Icon: Target,
      name: t.raw('phases.1.title'),
      description: t.raw('phases.1.description'),
      href: `/${locale}/process#phase-1`,
      cta: "Explorar",
      background: (
        <div className="absolute inset-0 bg-gradient-to-br from-blue-400/30 via-blue-300/20 to-transparent" />
      ),
      className: "lg:col-span-2",
    },
    {
      Icon: Lightbulb,
      name: t.raw('phases.2.title'),
      description: t.raw('phases.2.description'),
      href: `/${locale}/process#phase-2`,
      cta: "Descubrir",
      background: (
        <div className="absolute inset-0 bg-gradient-to-br from-purple-400/30 via-purple-300/20 to-transparent" />
      ),
      className: "lg:col-span-1",
    },
    {
      Icon: Beaker,
      name: t.raw('phases.3.title'),
      description: t.raw('phases.3.description'),
      href: `/${locale}/process#phase-3`,
      cta: "Ver proceso",
      background: (
        <div className="absolute inset-0 bg-gradient-to-br from-pink-400/30 via-pink-300/20 to-transparent" />
      ),
      className: "lg:col-span-1",
    },
    {
      Icon: Package,
      name: t.raw('phases.4.title'),
      description: t.raw('phases.4.description'),
      href: `/${locale}/process#phase-4`,
      cta: "Producción",
      background: (
        <div className="absolute inset-0 bg-gradient-to-br from-orange-400/30 via-orange-300/20 to-transparent" />
      ),
      className: "lg:col-span-1",
    },
    {
      Icon: Globe,
      name: t.raw('phases.5.title'),
      description: t.raw('phases.5.description'),
      href: `/${locale}/process#phase-5`,
      cta: "Distribución",
      background: (
        <div className="absolute inset-0 bg-gradient-to-br from-green-400/30 via-green-300/20 to-transparent" />
      ),
      className: "lg:col-span-1",
    },
    {
      Icon: TrendingUp,
      name: t.raw('phases.6.title'),
      description: t.raw('phases.6.description'),
      href: `/${locale}/process#phase-6`,
      cta: "Crecimiento",
      background: (
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-400/30 via-indigo-300/20 to-transparent" />
      ),
      className: "lg:col-span-3",
    },
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Glass-style gradient background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-400 via-pink-400 to-orange-400 opacity-15" />
        <div className="absolute inset-0 bg-gradient-to-tl from-blue-400 via-cyan-400 to-green-400 opacity-10" />
      </div>

      <div className="container relative z-10 px-4 md:px-6">
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          {/* Glass header card */}
          <div className="glass-gradient rounded-3xl p-8 max-w-4xl mx-auto">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-white drop-shadow-lg">
              {t('title')}
            </h2>
            <div className="glass-light rounded-2xl px-6 py-3 inline-block">
              <p className="text-xl text-gray-800">
                {t('subtitle')}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Bento Grid with Glass Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <BentoGrid className="lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <BentoCard key={feature.name} {...feature} />
            ))}
          </BentoGrid>
        </motion.div>

        {/* CTA Section with Glass Button */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-center mt-16"
        >
          <Link href={`/${locale}/process`}>
            <button
              className="group inline-flex items-center gap-2 px-8 py-4 glass border-2 border-white/30 text-white rounded-2xl font-semibold shadow-2xl hover:bg-white/20 transition-all duration-300 hover:scale-105 active:scale-95"
            >
              <span>Conocer el proceso completo</span>
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}