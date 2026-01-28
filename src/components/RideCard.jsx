import React from 'react';
import { Clock, Users, List } from 'lucide-react';

export const RideCard = ({ rideConfig, rideState }) => {
  const currentLoad = rideState.activeRiders.reduce((acc, curr) => acc + curr.count, 0);
  const queueCount = rideState.queue.reduce((acc, curr) => acc + curr.count, 0);
  const percentage = (currentLoad / rideConfig.capacity) * 100;
  
  // Format seconds to MM:SS
  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      {/* Header */}
      <div className={`p-4 border-b border-gray-100 flex justify-between items-center ${rideConfig.color} bg-opacity-10`}>
        <h3 className="font-bold text-lg text-gray-800">{rideConfig.name}</h3>
        <span className="text-xs font-semibold px-2 py-1 bg-white rounded-full text-gray-600 border border-gray-200">
          {rideConfig.durationSec / 60} Min Ride
        </span>
      </div>

      {/* Visual Capacity Bar */}
      <div className="p-6">
        <div className="flex justify-between text-sm mb-2 font-medium text-gray-600">
          <span>Capacity: {currentLoad} / {rideConfig.capacity}</span>
          <span>{percentage.toFixed(0)}% Full</span>
        </div>
        <div className="w-full bg-gray-100 rounded-full h-4 overflow-hidden mb-6">
          <div 
            className={`h-full transition-all duration-500 ease-out ${rideConfig.color}`} 
            style={{ width: `${percentage}%` }}
          ></div>
        </div>

        {/* Active Riders List (Timers) */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold text-gray-400 uppercase flex items-center gap-1">
            <Clock size={12} /> Active Groups
          </h4>
          <div className="h-32 overflow-y-auto pr-2 space-y-2">
            {rideState.activeRiders.length === 0 && (
              <p className="text-sm text-gray-400 italic">No active riders.</p>
            )}
            {rideState.activeRiders.map((group, idx) => (
              <div key={idx} className="flex justify-between items-center bg-gray-50 p-2 rounded text-sm border border-gray-100">
                <span className="font-medium text-gray-700">Booking #{group.bookingId} ({group.count} ppl)</span>
                <span className="font-mono text-brand-600 font-bold">{formatTime(group.remainingTime)}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Queue List */}
        <div className="mt-4 pt-4 border-t border-gray-100">
          <h4 className="text-xs font-bold text-gray-400 uppercase flex items-center gap-1 mb-2">
            <List size={12} /> Queue ({queueCount})
          </h4>
          {queueCount > 0 ? (
            <div className="flex flex-wrap gap-2">
              {rideState.queue.map((group, idx) => (
                <span key={idx} className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded-md font-medium">
                  #{group.bookingId}: {group.count}ppl
                </span>
              ))}
            </div>
          ) : (
            <p className="text-xs text-gray-400">Queue is empty.</p>
          )}
        </div>
      </div>
    </div>
  );
};