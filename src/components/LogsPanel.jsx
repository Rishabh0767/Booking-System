import React from 'react';
import { useRideSystem } from '../context/RideContext';

export const LogsPanel = () => {
  const { state } = useRideSystem();

  return (
    <div className="bg-gray-900 text-white p-4 rounded-xl shadow-lg h-[500px] flex flex-col">
      <h3 className="text-sm font-bold uppercase tracking-wider text-gray-400 mb-4 border-b border-gray-700 pb-2">
        Live Event Logs
      </h3>
      <div className="flex-1 overflow-y-auto space-y-2 font-mono text-sm">
        {state.logs.length === 0 && <p className="text-gray-600 italic">System ready...</p>}
        {state.logs.map((log) => (
          <div key={log.id} className="flex gap-2">
            <span className="text-gray-500">[{new Date(log.id).toLocaleTimeString()}]</span>
            <span className={
              log.type === 'success' ? 'text-green-400' : 
              log.type === 'warning' ? 'text-yellow-400' : 
              'text-blue-300'
            }>
              {log.msg}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};