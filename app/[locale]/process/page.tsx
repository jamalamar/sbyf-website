import { useTranslations } from 'next-intl';
import PhaseCard from '@/components/process/PhaseCard';

export default function ProcessPage() {
  const t = useTranslations('process');

  const phases = [
    { number: '1', color: 'bg-blue-600' },
    { number: '2', color: 'bg-purple-600' },
    { number: '3', color: 'bg-green-600' },
    { number: '4', color: 'bg-yellow-500' },
    { number: '5', color: 'bg-orange-600' },
    { number: '6', color: 'bg-red-600' },
  ];

  return (
    <div className="pt-24 py-12">
      <div className="container">
        <div className="text-center mb-12">
          <h1 className="text-4xl lg:text-5xl font-bold text-blue-900 mb-4">
            {t('title')}
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t('subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {phases.map((phase) => {
            const phaseData = t.raw(`phases.${phase.number}`);
            return (
              <PhaseCard
                key={phase.number}
                number={phase.number}
                title={phaseData.title}
                description={phaseData.description}
                items={phaseData.items}
                color={phase.color}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}