
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { UrlInputForm } from './components/UrlInputForm';
import { AnalysisResult } from './components/AnalysisResult';
import { analyzeUrl } from './services/geminiService';
import type { AnalysisReport } from './types';
import { LoadingSpinner } from './components/LoadingSpinner';

const App: React.FC = () => {
  const [analysis, setAnalysis] = useState<AnalysisReport | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleUrlAnalysis = useCallback(async (url: string) => {
    if (!url) {
      setError('Please enter a URL to analyze.');
      return;
    }
    
    setIsLoading(true);
    setError(null);
    setAnalysis(null);

    try {
      const result = await analyzeUrl(url);
      setAnalysis(result);
    } catch (e: unknown) {
      console.error(e);
      if (e instanceof Error) {
        setError(`Analysis failed: ${e.message}. Please check the console for more details.`);
      } else {
        setError('An unknown error occurred during analysis.');
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto">
          <p className="text-center text-lg text-gray-400 mb-8">
            Enter a URL to scan for phishing, malware, and other security threats. Our AI will provide a comprehensive risk assessment.
          </p>
          <UrlInputForm onSubmit={handleUrlAnalysis} isLoading={isLoading} />
          
          {isLoading && <LoadingSpinner />}
          
          {error && (
            <div className="mt-8 p-4 bg-red-900/50 border border-red-700 text-red-300 rounded-lg text-center">
              <p className="font-semibold">Error</p>
              <p>{error}</p>
            </div>
          )}
          
          {analysis && !isLoading && (
            <div className="mt-8">
              <AnalysisResult report={analysis} />
            </div>
          )}
        </div>
      </main>
      <footer className="text-center py-4 text-gray-600 text-sm">
        <p>Powered by Gemini API. For educational purposes only.</p>
      </footer>
    </div>
  );
};

export default App;
