import React from 'react';
import { CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import type { AnalysisResult } from '../types.js';

interface Props {
  data: AnalysisResult;
}

const Dashboard: React.FC<Props> = ({ data }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 animate-in fade-in duration-500">
      {/* Match Score Card */}
      <div className="bg-white p-6 rounded-xl shadow-md text-center md:col-span-1 flex flex-col justify-center items-center border-t-4 border-blue-500">
        <h3 className="text-lg font-semibold text-gray-600">Match Score</h3>
        <div className="text-6xl font-bold text-blue-600 mt-4">{data.score}%</div>
        <p className="text-gray-400 text-sm mt-4 italic">Based on vector analysis</p>
      </div>

      {/* Insights Card */}
      <div className="bg-white p-6 rounded-xl shadow-md md:col-span-2 space-y-6">
        <div className="border-b pb-4">
            <h4 className="text-lg font-semibold text-gray-800 mb-2">AI Summary</h4>
            <p className="text-gray-600 text-sm leading-relaxed">{data.summary}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <h4 className="flex items-center font-bold text-green-700 mb-3">
              <CheckCircle size={20} className="mr-2" /> Strengths
            </h4>
            <ul className="space-y-2">
              {data.strengths?.map((s: string, i: number) => (
                <li key={i} className="flex items-start text-sm text-gray-700 bg-green-50 p-2 rounded">
                    <span className="mr-2">•</span> {s}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="flex items-center font-bold text-red-700 mb-3">
              <AlertCircle size={20} className="mr-2" /> Missing / Gaps
            </h4>
            <ul className="space-y-2">
              {data.gaps?.map((g: string, i: number) => (
                <li key={i} className="flex items-start text-sm text-gray-700 bg-red-50 p-2 rounded">
                     <span className="mr-2">•</span> {g}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;