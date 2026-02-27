import React, { createContext, useContext, useState, useEffect } from 'react';

interface BandwidthContextType {
  isLowBandwidth: boolean;
  toggleBandwidth: () => void;
}

const BandwidthContext = createContext<BandwidthContextType | undefined>(undefined);

export const BandwidthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isLowBandwidth, setIsLowBandwidth] = useState(() => {
    return localStorage.getItem('lowBandwidth') === 'true';
  });

  const toggleBandwidth = () => {
    setIsLowBandwidth(prev => {
      const newVal = !prev;
      localStorage.setItem('lowBandwidth', String(newVal));
      return newVal;
    });
  };

  useEffect(() => {
    if (isLowBandwidth) {
      document.body.classList.add('low-bandwidth');
    } else {
      document.body.classList.remove('low-bandwidth');
    }
  }, [isLowBandwidth]);

  return (
    <BandwidthContext.Provider value={{ isLowBandwidth, toggleBandwidth }}>
      {children}
    </BandwidthContext.Provider>
  );
};

export const useBandwidth = () => {
  const context = useContext(BandwidthContext);
  if (!context) throw new Error('useBandwidth must be used within BandwidthProvider');
  return context;
};
