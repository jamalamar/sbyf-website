interface PhaseCardProps {
  number: string;
  title: string;
  description: string;
  items: string[];
  color: string;
}

export default function PhaseCard({ number, title, description, items, color }: PhaseCardProps) {
  return (
    <div id={`phase-${number}`} className="bg-white rounded-lg shadow-lg overflow-hidden">
      <div className={`${color} p-6 text-white`}>
        <div className="flex items-center">
          <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mr-4">
            <span className="text-3xl font-bold">{number}</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold">Fase {number}</h3>
            <h4 className="text-xl">{title}</h4>
          </div>
        </div>
      </div>
      <div className="p-6">
        <p className="text-gray-700 mb-6 text-lg">{description}</p>
        <ul className="space-y-3">
          {items.map((item, index) => (
            <li key={index} className="flex items-start">
              <svg className="w-5 h-5 text-green-500 mt-0.5 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="text-gray-600">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}