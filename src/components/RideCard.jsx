import { Clock, Users, List, AlertTriangle, Timer, ChevronDown, ChevronUp, Eye } from 'lucide-react';
import { useState } from 'react';

// Compact Seat Visualization Component
const CompactSeatVisualization = ({ rideConfig, rideState }) => {
  // Determine occupied seats
  const occupiedSeats = new Set();
  let seatCounter = 0;
  
  rideState.activeRiders.forEach(rider => {
    for (let i = 0; i < rider.count; i++) {
      occupiedSeats.add(seatCounter);
      seatCounter++;
    }
  });

  if (rideConfig.id === 'roller_coaster') {
    // Create 4x5 grid for roller coaster
    const rows = 4;
    const seatsPerRow = 5;
    const seatLayout = [];
    
    for (let row = 0; row < rows; row++) {
      const rowSeats = [];
      for (let seat = 0; seat < seatsPerRow; seat++) {
        rowSeats.push(row * seatsPerRow + seat);
      }
      seatLayout.push(rowSeats);
    }

    return (
      <div className="bg-gray-50 rounded-lg p-3 border border-gray-200">
        <div className="space-y-2">
          {seatLayout.map((row, rowIndex) => (
            <div key={rowIndex} className="flex justify-center gap-1">
              {row.map(seatIndex => (
                <div
                  key={seatIndex}
                  className={`w-3 h-3 rounded transition-all duration-300 ${
                    occupiedSeats.has(seatIndex) 
                      ? 'bg-blue-500 animate-pulse border border-blue-400' 
                      : 'bg-gray-300 border border-gray-400 hover:bg-gray-200'
                  }`}
                  title={occupiedSeats.has(seatIndex) ? 'Occupied' : 'Available'}
                />
              ))}
            </div>
          ))}
        </div>
        <div className="text-center text-gray-500 text-xs mt-2 font-medium">
          Roller Coaster Cars
        </div>
      </div>
    );
  } else {
    // Create circular layout for ferris wheel
    const seatsPerGondola = 2;
    const gondolas = rideConfig.capacity / seatsPerGondola;
    const gondolaLayout = [];
    
    for (let gondola = 0; gondola < gondolas; gondola++) {
      const gondolaSeats = [];
      for (let seat = 0; seat < seatsPerGondola; seat++) {
        gondolaSeats.push(gondola * seatsPerGondola + seat);
      }
      gondolaLayout.push(gondolaSeats);
    }

    return (
      <div className="bg-gray-50 rounded-lg p-3 border border-gray-200">
        <div className="relative">
          <div className="w-32 h-32 mx-auto relative">
            <div className="absolute inset-0 border-2 border-green-300 rounded-full shadow-inner"></div>
            <div className="absolute inset-2 border border-green-200 rounded-full"></div>
            
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-green-500 rounded-full shadow-md"></div>
            
            {gondolaLayout.map((gondola, gondolaIndex) => {
              const angle = (gondolaIndex * 360) / gondolaLayout.length;
              const radius = 50;
              const x = Math.cos((angle - 90) * Math.PI / 180) * radius;
              const y = Math.sin((angle - 90) * Math.PI / 180) * radius;
              
              return (
                <div
                  key={gondolaIndex}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2"
                  style={{
                    left: `calc(50% + ${x}px)`,
                    top: `calc(50% + ${y}px)`
                  }}
                >
                  <div className="flex gap-0.5 p-0.5 bg-white rounded border border-gray-300 shadow-sm">
                    {gondola.map(seatIndex => (
                      <div
                        key={seatIndex}
                        className={`w-2 h-2 rounded transition-all duration-300 ${
                          occupiedSeats.has(seatIndex) 
                            ? 'bg-green-500 animate-pulse border border-green-400' 
                            : 'bg-gray-300 border border-gray-400'
                        }`}
                        title={occupiedSeats.has(seatIndex) ? 'Occupied' : 'Available'}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="text-center text-gray-500 text-xs mt-2 font-medium">
          Ferris Wheel Gondolas
        </div>
      </div>
    );
  }
};

export const RideCard = ({ rideConfig, rideState, compact = false }) => {
  const [isSeatsExpanded, setIsSeatsExpanded] = useState(false);
  const currentLoad = rideState.activeRiders.reduce((acc, curr) => acc + curr.count, 0);
  const queueCount = rideState.queue.reduce((acc, curr) => acc + curr.count, 0);
  const percentage = (currentLoad / rideConfig.capacity) * 100;
  
  // Calculate estimated wait time
  const estimatedWaitTime = queueCount > 0 ? Math.ceil((queueCount / rideConfig.capacity) * (rideConfig.durationSec / 60)) : 0;
  
  // Determine capacity status
  const getCapacityStatus = () => {
    if (percentage === 0) return { color: 'gray', text: 'Available' };
    if (percentage < 50) return { color: 'green', text: 'Low' };
    if (percentage < 80) return { color: 'yellow', text: 'Moderate' };
    return { color: 'red', text: 'High' };
  };

  const capacityStatus = getCapacityStatus();
  
  // Format seconds to MM:SS
  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  // Compact version for sidebar
  if (compact) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200/50 backdrop-blur-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 group overflow-hidden animate-fade-in">
        {/* Compact Header with Image */}
        <div className="relative overflow-hidden">
          <img 
            src={rideConfig.image} 
            alt={rideConfig.name}
            className="w-full h-32 object-cover group-hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              if (e.target.src !== rideConfig.fallbackImage) {
                e.target.src = rideConfig.fallbackImage;
              } else {
                e.target.src = 'https://via.placeholder.com/400x200/6b7280/ffffff?text=' + encodeURIComponent(rideConfig.name);
              }
            }}
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
          <div className="absolute bottom-2 left-3 text-white">
            <h3 className="text-lg font-bold drop-shadow-lg">{rideConfig.name}</h3>
          </div>
          <div className={`absolute top-2 right-2 px-2 py-1 rounded-full text-xs font-medium backdrop-blur-sm border shadow-lg ${
            capacityStatus.color === 'green' ? 'bg-green-100/90 text-green-800 border-green-200' :
            capacityStatus.color === 'yellow' ? 'bg-yellow-100/90 text-yellow-800 border-yellow-200' :
            capacityStatus.color === 'red' ? 'bg-red-100/90 text-red-800 border-red-200' :
            'bg-gray-100/90 text-gray-800 border-gray-200'
          }`}>
            {currentLoad > 0 ? 'Running' : 'Upcoming'}
          </div>
        </div>

        <div className="p-4">
          <div className="text-sm text-gray-600 mb-3">
            <div className="flex justify-between">
              <span>{currentLoad} / {rideConfig.capacity} Riders</span>
              <span>Duration: {rideConfig.durationSec / 60} mins</span>
            </div>
          </div>

          {/* Capacity Bar */}
          <div className="w-full bg-gray-200 rounded-full h-2 mb-3 overflow-hidden">
            <div 
              className={`h-full rounded-full transition-all duration-500 ${
                capacityStatus.color === 'green' ? 'bg-gradient-to-r from-green-500 to-green-600' :
                capacityStatus.color === 'yellow' ? 'bg-gradient-to-r from-yellow-500 to-yellow-600' :
                'bg-gradient-to-r from-red-500 to-red-600'
              }`}
              style={{ width: `${percentage}%` }}
            />
          </div>

          {/* Collapsible Seat Visualization */}
          <div className="mb-3">
            <button
              onClick={() => setIsSeatsExpanded(!isSeatsExpanded)}
              className="flex items-center justify-between w-full text-left text-sm text-gray-600 hover:text-gray-800 transition-colors p-2 hover:bg-gray-50 rounded-lg"
            >
              <span className="flex items-center gap-2">
                <Eye size={14} />
                Seat Layout
              </span>
              {isSeatsExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            </button>
            
            <div className={`transition-all duration-500 ease-in-out ${isSeatsExpanded ? 'max-h-40 opacity-100 mt-3' : 'max-h-0 opacity-0'} overflow-hidden`}>
              <CompactSeatVisualization 
                rideConfig={rideConfig} 
                rideState={rideState} 
              />
            </div>
          </div>

          {/* Queue Info */}
          {queueCount > 0 && (
            <div className="flex items-center justify-between text-xs text-yellow-700 bg-yellow-100 px-2 py-1 rounded-lg mb-3 border border-yellow-200">
              <span>Queue: {queueCount} Waiting</span>
              <span>~{estimatedWaitTime} min wait</span>
            </div>
          )}

          {/* Active Riders */}
          {rideState.activeRiders.length > 0 && (
            <div className="space-y-1">
              <div className="text-xs text-gray-500 font-medium">Active Riders:</div>
              {rideState.activeRiders.slice(0, 2).map((group, idx) => (
                <div key={idx} className="flex justify-between items-center text-xs bg-gradient-to-r from-blue-50 to-blue-100 p-2 rounded-lg border border-blue-200">
                  <span className="text-blue-800 font-medium">Booking #{group.bookingId}</span>
                  <span className="text-blue-600 font-mono font-bold">{formatTime(group.remainingTime)}</span>
                </div>
              ))}
              {rideState.activeRiders.length > 2 && (
                <div className="text-xs text-gray-500 text-center py-1">
                  +{rideState.activeRiders.length - 2} more riders
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    );
  }

  // Create seat layout
  const createSeatLayout = () => {
    const seats = [];
    const totalSeats = rideConfig.capacity;
    
    if (rideConfig.id === 'roller_coaster') {
      const rows = 4;
      const seatsPerRow = 5;
      
      for (let row = 0; row < rows; row++) {
        const rowSeats = [];
        for (let seat = 0; seat < seatsPerRow; seat++) {
          rowSeats.push(row * seatsPerRow + seat);
        }
        seats.push(rowSeats);
      }
    } else {
      const seatsPerGondola = 2;
      const gondolas = totalSeats / seatsPerGondola;
      
      for (let gondola = 0; gondola < gondolas; gondola++) {
        const gondolaSeats = [];
        for (let seat = 0; seat < seatsPerGondola; seat++) {
          gondolaSeats.push(gondola * seatsPerGondola + seat);
        }
        seats.push(gondolaSeats);
      }
    }
    
    return seats;
  };

  const seatLayout = createSeatLayout();
  
  // Determine occupied seats
  const occupiedSeats = new Set();
  let seatCounter = 0;
  
  rideState.activeRiders.forEach(rider => {
    for (let i = 0; i < rider.count; i++) {
      occupiedSeats.add(seatCounter);
      seatCounter++;
    }
  });

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200/50 backdrop-blur-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 group animate-fade-in">
      {/* Ride Image */}
      <div className="relative overflow-hidden rounded-t-2xl">
        <img 
          src={rideConfig.image} 
          alt={rideConfig.name}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
          onError={(e) => {
            // Try fallback image first, then placeholder
            if (e.target.src !== rideConfig.fallbackImage) {
              e.target.src = rideConfig.fallbackImage;
            } else {
              e.target.src = 'https://via.placeholder.com/400x250/6b7280/ffffff?text=' + encodeURIComponent(rideConfig.name);
            }
          }}
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        <div className="absolute bottom-4 left-4 text-white">
          <h3 className="text-2xl font-bold mb-1 drop-shadow-lg">{rideConfig.name}</h3>
          <p className="text-white/90 text-sm drop-shadow-md">{rideConfig.description}</p>
        </div>
        {/* Capacity Status Badge */}
        <div className={`absolute top-4 right-4 inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-full backdrop-blur-sm border shadow-lg ${
          capacityStatus.color === 'green' ? 'bg-green-100/90 text-green-800 border-green-200' :
          capacityStatus.color === 'yellow' ? 'bg-yellow-100/90 text-yellow-800 border-yellow-200' :
          capacityStatus.color === 'red' ? 'bg-red-100/90 text-red-800 border-red-200' :
          'bg-gray-100/90 text-gray-800 border-gray-200'
        }`}>
          {capacityStatus.color === 'red' && <AlertTriangle size={12} />}
          {capacityStatus.text}
        </div>
      </div>

      {/* Header */}
      <div className="relative overflow-hidden">
        <div className={`p-6 bg-gradient-to-br ${
          rideConfig.id === 'roller_coaster' 
            ? 'from-blue-500 to-blue-600' 
            : 'from-green-500 to-green-600'
        } text-white`}>
          {/* Ride Stats */}
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="bg-white/10 rounded-lg p-3 backdrop-blur-sm hover:bg-white/20 transition-colors">
              <Timer size={16} className="mx-auto mb-1 text-white/80" />
              <div className="text-lg font-bold">{rideConfig.durationSec / 60}</div>
              <div className="text-xs text-white/70">Minutes</div>
            </div>
            <div className="bg-white/10 rounded-lg p-3 backdrop-blur-sm hover:bg-white/20 transition-colors">
              <Users size={16} className="mx-auto mb-1 text-white/80" />
              <div className="text-lg font-bold">{rideConfig.capacity}</div>
              <div className="text-xs text-white/70">Capacity</div>
            </div>
            <div className="bg-white/10 rounded-lg p-3 backdrop-blur-sm hover:bg-white/20 transition-colors">
              <Clock size={16} className="mx-auto mb-1 text-white/80" />
              <div className="text-lg font-bold">{estimatedWaitTime}</div>
              <div className="text-xs text-white/70">Min Wait</div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-6">
        {/* Capacity Status */}
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <h4 className="font-semibold text-gray-800 flex items-center gap-2">
              <Users size={16} />
              Current Capacity
            </h4>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between text-sm text-gray-600">
              <span>{currentLoad} / {rideConfig.capacity} riders</span>
              <span>{percentage.toFixed(0)}% occupied</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
              <div 
                className={`h-full rounded-full transition-all duration-500 ease-out ${
                  capacityStatus.color === 'green' ? 'bg-gradient-to-r from-green-500 to-green-600' :
                  capacityStatus.color === 'yellow' ? 'bg-gradient-to-r from-yellow-500 to-yellow-600' :
                  'bg-gradient-to-r from-red-500 to-red-600'
                }`}
                style={{ width: `${percentage}%` }}
              />
            </div>
          </div>
        </div>

        {/* Collapsible Seat Visualization */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="font-semibold text-gray-800 flex items-center gap-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
              Live Seat Status
            </h4>
            <button
              onClick={() => setIsSeatsExpanded(!isSeatsExpanded)}
              className="flex items-center gap-2 px-3 py-1 text-sm text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-all duration-200 hover:shadow-sm"
            >
              <Eye size={14} />
              {isSeatsExpanded ? 'Hide' : 'Show'}
              {isSeatsExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            </button>
          </div>
          
          <div className={`transition-all duration-500 ease-in-out ${isSeatsExpanded ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'} overflow-hidden`}>
            {rideConfig.id === 'roller_coaster' ? (
              <div className="bg-gray-50 rounded-xl p-4 h-64 flex flex-col justify-center border border-gray-200">
                <div className="space-y-3">
                  {seatLayout.map((row, rowIndex) => (
                    <div key={rowIndex} className="flex justify-center gap-2">
                      {row.map(seatIndex => (
                        <div
                          key={seatIndex}
                          className={`seat ${occupiedSeats.has(seatIndex) ? 'seat-occupied' : 'seat-empty'}`}
                          title={occupiedSeats.has(seatIndex) ? 'Occupied' : 'Available'}
                        />
                      ))}
                    </div>
                  ))}
                </div>
                <div className="text-center text-gray-500 text-xs mt-3 font-medium">
                  Roller Coaster Cars
                </div>
              </div>
            ) : (
              <div className="bg-gray-50 rounded-xl p-4 h-64 flex flex-col justify-center border border-gray-200">
                <div className="relative">
                  <div className="w-56 h-56 mx-auto relative">
                    <div className="absolute inset-0 border-4 border-green-300 rounded-full shadow-inner"></div>
                    <div className="absolute inset-4 border-2 border-green-200 rounded-full"></div>
                    <div className="absolute inset-8 border border-green-100 rounded-full"></div>
                    
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-green-500 rounded-full shadow-md"></div>
                    
                    {seatLayout.map((gondola, gondolaIndex) => {
                      const angle = (gondolaIndex * 360) / seatLayout.length;
                      const radius = 100;
                      const x = Math.cos((angle - 90) * Math.PI / 180) * radius;
                      const y = Math.sin((angle - 90) * Math.PI / 180) * radius;
                      
                      return (
                        <div
                          key={gondolaIndex}
                          className="absolute transform -translate-x-1/2 -translate-y-1/2"
                          style={{
                            left: `calc(50% + ${x}px)`,
                            top: `calc(50% + ${y}px)`
                          }}
                        >
                          <div className="flex gap-1 p-1 bg-white rounded-lg shadow-sm border border-gray-200">
                            {gondola.map(seatIndex => (
                              <div
                                key={seatIndex}
                                className={`seat ${occupiedSeats.has(seatIndex) ? 'seat-occupied' : 'seat-empty'}`}
                                title={occupiedSeats.has(seatIndex) ? 'Occupied' : 'Available'}
                              />
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
                <div className="text-center text-gray-500 text-xs mt-3 font-medium">
                  Ferris Wheel Gondolas
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Active Riders */}
        <div className="space-y-3">
          <h4 className="font-semibold text-gray-800 flex items-center gap-2">
            <Clock size={16} />
            Active Riders ({rideState.activeRiders.length})
          </h4>
          <div className="max-h-32 overflow-y-auto scrollbar-hide space-y-2">
            {rideState.activeRiders.length === 0 ? (
              <div className="text-center py-4 text-gray-400">
                <Users size={24} className="mx-auto mb-2 opacity-50" />
                <p className="text-sm">No active riders</p>
              </div>
            ) : (
              rideState.activeRiders.map((group, idx) => (
                <div key={idx} className="flex justify-between items-center bg-gradient-to-r from-blue-50 to-blue-100 p-3 rounded-lg border border-blue-200 hover:shadow-sm transition-all duration-200">
                  <div className="space-y-1">
                    <span className="font-medium text-blue-800">
                      Booking #{group.bookingId}
                    </span>
                    <div className="text-xs text-blue-600">
                      {group.count} {group.count === 1 ? 'person' : 'people'}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-mono text-lg font-bold text-blue-700">
                      {formatTime(group.remainingTime)}
                    </div>
                    <div className="text-xs text-blue-600">remaining</div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Queue */}
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <h4 className="font-semibold text-gray-800 flex items-center gap-2">
              <List size={16} />
              Queue
            </h4>
            <div className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-full bg-yellow-100 text-yellow-800 border border-yellow-200">
              {queueCount} waiting
            </div>
          </div>
          
          {queueCount > 0 ? (
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-yellow-700 bg-yellow-50 p-2 rounded-lg border border-yellow-200">
                <AlertTriangle size={14} />
                Estimated wait: {estimatedWaitTime} minutes
              </div>
              <div className="flex flex-wrap gap-2">
                {rideState.queue.map((group, idx) => (
                  <div key={idx} className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-full bg-yellow-100 text-yellow-800 border border-yellow-200 hover:bg-yellow-200 transition-colors">
                    #{group.bookingId}: {group.count} {group.count === 1 ? 'person' : 'people'}
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center py-3 text-gray-400">
              <div className="text-sm">No queue - immediate boarding available!</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};