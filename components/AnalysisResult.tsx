
import React from 'react';
import type { AnalysisReport, Classification } from '../types';
import { Card } from './ui/Card';
import { AlertTriangle, CheckCircle, ShieldAlert, ShieldOff } from 'lucide-react';

const classificationStyles: Record<Classification, {
  bgColor: string;
  textColor: string;
  borderColor: string;
  icon: React.ReactNode;
  title: string;
}> = {
  Safe: {
    bgColor: 'bg-green-900/50',
    textColor: 'text-green-300',
    borderColor: 'border-green-700',
    icon: <CheckCircle className="h-10 w-10 text-green-400" />,
    title: 'URL is Safe'
  },
  Suspicious: {
    bgColor: 'bg-yellow-900/50',
    textColor: 'text-yellow-300',
    borderColor: 'border-yellow-700',
    icon: <AlertTriangle className="h-10 w-10 text-yellow-400" />,
    title: 'URL is Suspicious'
  },
  Phishing: {
    bgColor: 'bg-red-900/50',
    textColor: 'text-red-300',
    borderColor: 'border-red-700',
    icon: <ShieldAlert className="h-10 w-10 text-red-400" />,
    title: 'Phishing Threat Detected'
  },
  Malicious: {
    bgColor: 'bg-red-900/50',
    textColor: 'text-red-300',
    borderColor: 'border-red-700',
    icon: <ShieldOff className="h-10 w-10 text-red-400" />,
    title: 'Malicious Content Detected'
  },
};

const RiskScoreBar: React.FC<{ score: number }> = ({ score }) => {
    const width = `${score}%`;
    let colorClass = 'bg-green-500';
    if (score > 80) colorClass = 'bg-red-600';
    else if (score > 50) colorClass = 'bg-yellow-500';

    return (
        <div className="w-full bg-gray-700 rounded-full h-4 my-2">
            <div
                className={`h-4 rounded-full transition-all duration-500 ${colorClass}`}
                style={{ width }}
            ></div>
        </div>
    );
};

export const AnalysisResult: React.FC<{ report: AnalysisReport }> = ({ report }) => {
  const styles = classificationStyles[report.classification] || classificationStyles.Suspicious;

  return (
    <Card className={`border ${styles.borderColor} ${styles.bgColor}`}>
      <div className="flex flex-col sm:flex-row items-start space-y-4 sm:space-y-0 sm:space-x-6 p-6">
        <div className="flex-shrink-0">{styles.icon}</div>
        <div className="flex-grow">
          <h2 className={`text-2xl font-bold ${styles.textColor}`}>{styles.title}</h2>
          <p className="text-gray-300 mt-2">{report.explanation}</p>
        </div>
        <div className="flex-shrink-0 text-center bg-gray-800 p-4 rounded-lg w-full sm:w-auto">
            <p className="text-sm font-medium text-gray-400">RISK SCORE</p>
            <p className={`text-4xl font-bold ${styles.textColor}`}>{report.riskScore}</p>
        </div>
      </div>
      <div className="px-6 pb-6">
          <h3 className="text-lg font-semibold text-gray-300 mb-2">Risk Meter</h3>
          <RiskScoreBar score={report.riskScore} />
      </div>
      <div className="bg-gray-800/50 p-6 rounded-b-lg">
        <h3 className="text-lg font-semibold text-gray-300 mb-3">Key Features Detected</h3>
        <ul className="space-y-2">
          {report.detectedFeatures.map((feature, index) => (
            <li key={index} className="flex items-center text-gray-400">
              <svg className="h-4 w-4 mr-2 text-cyan-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
};
