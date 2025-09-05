import { useTranslations } from 'next-intl';
import Link from 'next/link';

export default function ServicesPage() {
  const t = useTranslations('process');
  const locale = 'es';

  const services = [
    {
      icon: '🔬',
      title: 'Investigación y Desarrollo',
      description: 'Desarrollo de recetas innovadoras y formulaciones únicas para tu producto.',
      features: ['Análisis de mercado', 'Validación de concepto', 'Pruebas de laboratorio'],
    },
    {
      icon: '🎨',
      title: 'Diseño y Branding',
      description: 'Creación de identidad de marca completa y diseño de empaque profesional.',
      features: ['Logotipos y etiquetas', 'Diseño de empaque', 'Material de marketing'],
    },
    {
      icon: '⚗️',
      title: 'Formulación y Producción',
      description: 'Escalamiento de recetas y gestión de producción a gran escala.',
      features: ['Formulación de recetas', 'Control de calidad', 'Escalamiento industrial'],
    },
    {
      icon: '📦',
      title: 'Distribución Nacional',
      description: 'Red de distribución en todo México con logística optimizada.',
      features: ['Canales minoristas', 'Operadores on-premise', 'Logística nacional'],
    },
    {
      icon: '🌎',
      title: 'Exportación Internacional',
      description: 'Apertura de mercados internacionales y gestión de exportaciones.',
      features: ['Documentación legal', 'Certificaciones', 'Distribución global'],
    },
    {
      icon: '📊',
      title: 'Consultoría Especializada',
      description: 'Asesoría experta en cada fase de tu proyecto de bebidas.',
      features: ['Estrategia de negocio', 'Optimización de procesos', 'Cumplimiento normativo'],
    },
  ];

  return (
    <div className="pt-24 py-12">
      <div className="container">
        <div className="text-center mb-12">
          <h1 className="text-4xl lg:text-5xl font-bold text-blue-900 mb-4">
            Nuestros Servicios
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Soluciones integrales para llevar tu producto de bebidas al siguiente nivel
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {services.map((service, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-bold text-blue-900 mb-3">{service.title}</h3>
              <p className="text-gray-600 mb-4">{service.description}</p>
              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-sm text-gray-600">
                    <svg className="w-4 h-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-blue-900 to-blue-700 rounded-lg p-8 text-white text-center">
          <h2 className="text-3xl font-bold mb-4">
            ¿No estás seguro por dónde empezar?
          </h2>
          <p className="text-xl mb-6">
            Podemos integrarnos en cualquier punto del proceso
          </p>
          <Link 
            href={`/${locale}/contact`}
            className="bg-amber-500 text-blue-900 px-8 py-3 rounded-lg font-semibold hover:bg-amber-400 transition-colors inline-block"
          >
            Agenda una Consulta
          </Link>
        </div>
      </div>
    </div>
  );
}