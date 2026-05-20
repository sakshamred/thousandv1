import React, { createContext, useContext, useState } from 'react';
import type { SimulationResult, HistoryEntry } from './types';
import { saveToHistory } from './storage';

interface SimulationContextType {
  currentIdea: string;
  setCurrentIdea: (idea: string) => void;
  currentResult: SimulationResult | null;
  setCurrentResult: (result: SimulationResult | null) => void;
  currentHistoryId: string;
  setCurrentHistoryId: (id: string) => void;
  // Compare mode
  compareA: HistoryEntry | null;
  setCompareA: (entry: HistoryEntry | null) => void;
  compareB: HistoryEntry | null;
  setCompareB: (entry: HistoryEntry | null) => void;
  // Save result
  saveResult: (idea: string, result: SimulationResult) => Promise<string>;
}

const SimulationContext = createContext<SimulationContextType>({
  currentIdea: '',
  setCurrentIdea: () => {},
  currentResult: null,
  setCurrentResult: () => {},
  currentHistoryId: '',
  setCurrentHistoryId: () => {},
  compareA: null,
  setCompareA: () => {},
  compareB: null,
  setCompareB: () => {},
  saveResult: async () => '',
});

export function SimulationProvider({ children }: { children: React.ReactNode }) {
  const [currentIdea, setCurrentIdea] = useState('');
  const [currentResult, setCurrentResult] = useState<SimulationResult | null>(null);
  const [currentHistoryId, setCurrentHistoryId] = useState('');
  const [compareA, setCompareA] = useState<HistoryEntry | null>(null);
  const [compareB, setCompareB] = useState<HistoryEntry | null>(null);

  const saveResult = async (idea: string, result: SimulationResult) => {
    const id = Date.now().toString();
    await saveToHistory({
      id,
      idea,
      timestamp: Date.now(),
      result,
    });
    setCurrentHistoryId(id);
    return id;
  };

  return (
    <SimulationContext.Provider
      value={{
        currentIdea,
        setCurrentIdea,
        currentResult,
        setCurrentResult,
        currentHistoryId,
        setCurrentHistoryId,
        compareA,
        setCompareA,
        compareB,
        setCompareB,
        saveResult,
      }}
    >
      {children}
    </SimulationContext.Provider>
  );
}

export function useSimulation() {
  return useContext(SimulationContext);
}
