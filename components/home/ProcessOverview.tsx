'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { useParams } from 'next/navigation';

export default function ProcessOverview() {
  const t = useTranslations('process');
  const params = useParams();
  const locale = params.locale as string;

  const phases = [
    { 
      number: '1', 
      icon: '🔍',
      gradient: 'from-blue-400 to-blue-600',
      delay: 'animation-delay-0'
    },
    { 
      number: '2', 
      icon: '💡',
      gradient: 'from-purple-400 to-purple-600',
      delay: 'animation-delay-100'
    },
    { 
      number: '3', 
      icon: '⚗️',
      gradient: 'from-pink-400 to-pink-600',
      delay: 'animation-delay-200'
    },
    { 
      number: '4', 
      icon: '📊',
      gradient: 'from-orange-400 to-orange-600',
      delay: 'animation-delay-300'
    },
    { 
      number: '5', 
      icon: '🚀',
      gradient: 'from-green-400 to-green-600',
      delay: 'animation-delay-400'
    },
    { 
      number: '6', 
      icon: '📈',
      gradient: 'from-indigo-400 to-indigo-600',
      delay: 'animation-delay-500'
    },
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-10" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-10" />
      </div>

      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            <span className="text-gradient">{t('title')}</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {t('subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {phases.map((phase, index) => {
            const phaseData = t.raw(`phases.${phase.number}`);
            return (
              <div
                key={phase.number}
                className={`glass-card-hover p-8 group ${phase.delay}`}
                style={{
                  animationDelay: `${index * 100}ms`
                }}
              >
                {/* Phase header */}
                <div className="flex items-start mb-6">
                  <div className="relative mr-4">
                    <div className={`w-16 h-16 bg-gradient-to-br ${phase.gradient} rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-lg group-hover:scale-110 transition-transform`}>
                      {phase.number}
                    </div>
                    <div className={`absolute inset-0 w-16 h-16 bg-gradient-to-br ${phase.gradient} rounded-2xl blur-xl opacity-40 group-hover:opacity-60 transition-opacity`} />
                  </div>
                  <div className="flex-1">
                    <div className="text-3xl mb-2">{phase.icon}</div>
                    <h3 className="text-xl font-bold text-gray-800">
                      {phaseData.title}
                    </h3>
                  </div>
                </div>

                {/* Description */}
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {phaseData.description}
                </p>

                {/* Learn more link */}
                <Link
                  href={`/${locale}/process#phase-${phase.number}`}
                  className="inline-flex items-center text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600 font-medium group-hover:from-purple-600 group-hover:to-pink-600 transition-all"
                >
                  <span>Ver más</span>
                  <svg 
                    className="ml-2 w-4 h-4 text-purple-600 group-hover:translate-x-1 transition-transform" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <Link 
            href={`/${locale}/process`} 
            className="btn-glass-primary"
          >
            <span>Conocer el proceso completo</span>
            <svg 
              className="ml-2 w-5 h-5" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}