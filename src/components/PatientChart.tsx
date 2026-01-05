import { useState, useEffect } from 'react';
import { useCountUp } from '../hooks/useCountUp';

interface PatientChartProps {
  newPatients: number;
  oldPatients: number;
  totalPatients: number;
}

export default function PatientChart({ newPatients, oldPatients, totalPatients }: PatientChartProps) {
  const [hoveredSection, setHoveredSection] = useState<string | null>(null);
  const [animatedNew, setAnimatedNew] = useState(0);
  const [animatedOld, setAnimatedOld] = useState(0);
  const [animatedTotal, setAnimatedTotal] = useState(0);

  // Animate numbers
  const animatedTotalCount = useCountUp(totalPatients, 2000);
  const animatedNewCount = useCountUp(newPatients, 2000);
  const animatedOldCount = useCountUp(oldPatients, 2000);

  useEffect(() => {
    setAnimatedTotal(animatedTotalCount);
    setAnimatedNew(animatedNewCount);
    setAnimatedOld(animatedOldCount);
  }, [animatedTotalCount, animatedNewCount, animatedOldCount]);

  const newPercentage = animatedTotal > 0 ? (animatedNew / animatedTotal) * 100 : 0;
  const oldPercentage = animatedTotal > 0 ? (animatedOld / animatedTotal) * 100 : 0;

  const circumference = 2 * Math.PI * 70;
  const newOffset = circumference - (newPercentage / 100) * circumference;
  const oldOffset = circumference - (oldPercentage / 100) * circumference;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-bold text-gray-900">Patient Summary</h2>
      </div>

      <div className="flex flex-col items-center">
        <div className="relative w-48 h-48">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 160 160">
            <circle
              cx="80"
              cy="80"
              r="70"
              fill="none"
              stroke="#E5E7EB"
              strokeWidth="20"
            />

            <circle
              cx="80"
              cy="80"
              r="70"
              fill="none"
              stroke="#60A5FA"
              strokeWidth="20"
              strokeDasharray={circumference}
              strokeDashoffset={newOffset}
              strokeLinecap="round"
              className="transition-all duration-2000 ease-out"
              style={{
                strokeDashoffset: newOffset,
                opacity: animatedTotal > 0 ? 1 : 0,
              }}
              onMouseEnter={() => setHoveredSection('new')}
              onMouseLeave={() => setHoveredSection(null)}
            />

            <circle
              cx="80"
              cy="80"
              r="70"
              fill="none"
              stroke="#FCD34D"
              strokeWidth="20"
              strokeDasharray={circumference}
              strokeDashoffset={oldOffset}
              strokeLinecap="round"
              className="transition-all duration-2000 ease-out"
              style={{
                strokeDashoffset: oldOffset,
                transform: `rotate(${(newPercentage / 100) * 360}deg)`,
                transformOrigin: 'center',
                opacity: animatedTotal > 0 ? 1 : 0,
              }}
              onMouseEnter={() => setHoveredSection('old')}
              onMouseLeave={() => setHoveredSection(null)}
            />
          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <p className="text-3xl font-bold text-gray-900 transition-all duration-300">{animatedTotal}</p>
            <p className="text-sm text-gray-600">Total Patients</p>
          </div>
        </div>

        <div className="w-full mt-6 space-y-3">
          <div
            className={`flex items-center justify-between p-3 rounded-lg transition-colors ${
              hoveredSection === 'new' ? 'bg-blue-50' : 'bg-gray-50'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 bg-blue-400 rounded-full" />
              <span className="text-sm font-medium text-gray-900">New Patients</span>
            </div>
            <div className="text-right">
              <p className="text-sm font-bold text-gray-900 transition-all duration-300">{animatedNew}</p>
              <p className="text-xs text-gray-600">{newPercentage.toFixed(1)}%</p>
            </div>
          </div>

          <div
            className={`flex items-center justify-between p-3 rounded-lg transition-colors ${
              hoveredSection === 'old' ? 'bg-yellow-50' : 'bg-gray-50'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 bg-yellow-300 rounded-full" />
              <span className="text-sm font-medium text-gray-900">Returning Patients</span>
            </div>
            <div className="text-right">
              <p className="text-sm font-bold text-gray-900 transition-all duration-300">{animatedOld}</p>
              <p className="text-xs text-gray-600">{oldPercentage.toFixed(1)}%</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
