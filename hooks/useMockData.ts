
import { useState, useEffect } from 'react';

const generateDataPoint = (lastValue: number) => {
  const change = (Math.random() - 0.5) * 10;
  const newValue = lastValue + change;
  return Math.max(0, Math.min(100, newValue));
};

export const useMockData = (initialPoints = 30) => {
  const [cpuData, setCpuData] = useState(() => 
    Array.from({ length: initialPoints }, () => ({
      name: '',
      usage: Math.random() * 40 + 10,
    }))
  );
  const [memData, setMemData] = useState(() => 
    Array.from({ length: initialPoints }, () => ({
      name: '',
      usage: Math.random() * 50 + 20,
    }))
  );
  const [netData, setNetData] = useState({
    up: Math.random() * 10,
    down: Math.random() * 50,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setCpuData(prevData => {
        const lastValue = prevData[prevData.length - 1]?.usage || 50;
        const newData = [...prevData.slice(1), { name: '', usage: generateDataPoint(lastValue) }];
        return newData;
      });

      setMemData(prevData => {
        const lastValue = prevData[prevData.length - 1]?.usage || 50;
        const newData = [...prevData.slice(1), { name: '', usage: generateDataPoint(lastValue) }];
        return newData;
      });

      setNetData({
        up: Math.max(0, netData.up + (Math.random() - 0.5) * 2),
        down: Math.max(0, netData.down + (Math.random() - 0.5) * 10),
      });
    }, 1500);

    return () => clearInterval(interval);
     // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [netData.down, netData.up]);

  return { cpuData, memData, netData };
};
   