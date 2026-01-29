import { RIDES } from '../config';
import { useRideSystem } from '../context/RideContext';
import { Ticket, AlertTriangle } from 'lucide-react';

export const BookingForm = ({ onOpenModal }) => {
  const { state } = useRideSystem();

  const isSystemRunning = state.status === 'RUNNING';

  return (
    <div className="space-y-4 animate-fade-in">
      {/* System Status Alert */}
      {!isSystemRunning && (
        <div className="flex items-center gap-3 p-4 bg-red-50 border border-red-200 rounded-xl animate-slide-up">
          <AlertTriangle size={20} className="text-red-600 flex-shrink-0" />
          <div>
            <h4 className="font-semibold text-red-800">System Offline</h4>
            <p className="text-sm text-red-700">Please start park operations to enable bookings</p>
          </div>
        </div>
      )}

      {/* Quick Stats */}
      <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-4 rounded-xl border border-gray-200">
        <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
          <Ticket size={16} />
          Current Status
        </h4>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <div className="text-gray-600">Total Bookings</div>
            <div className="text-2xl font-bold text-blue-600">{state.counters.totalBookings}</div>
          </div>
          <div>
            <div className="text-gray-600">Active Riders</div>
            <div className="text-2xl font-bold text-green-600">{state.counters.currentRiders}</div>
          </div>
        </div>
      </div>

      {/* Ride Status Cards */}
      <div className="space-y-3">
        <h4 className="font-semibold text-gray-800">Ride Availability</h4>
        {Object.values(RIDES).map(ride => {
          const rideLoad = state.rideStates[ride.id]?.activeRiders.reduce((acc, curr) => acc + curr.count, 0) || 0;
          const rideQueue = state.rideStates[ride.id]?.queue.reduce((acc, curr) => acc + curr.count, 0) || 0;
          const availableSeats = ride.capacity - rideLoad;
          const waitTime = rideQueue > 0 ? Math.ceil((rideQueue / ride.capacity) * (ride.durationSec / 60)) : 0;
          
          return (
            <div 
              key={ride.id}
              className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 hover:shadow-md transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-semibold text-gray-800">{ride.name}</span>
                <div className={`w-3 h-3 rounded-full ${
                  availableSeats === 0 ? 'bg-red-500' : 
                  availableSeats < ride.capacity * 0.3 ? 'bg-yellow-500' : 'bg-green-500'
                }`} />
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-xs text-gray-600 mb-2">
                <div>
                  <span className="text-gray-500">Available:</span> {availableSeats} seats
                </div>
                <div>
                  <span className="text-gray-500">Duration:</span> {ride.durationSec / 60} min
                </div>
              </div>

              {rideQueue > 0 && (
                <div className="flex items-center gap-1 text-xs text-yellow-700 bg-yellow-100 px-2 py-1 rounded-full w-fit">
                  <AlertTriangle size={10} />
                  {rideQueue} in queue • ~{waitTime} min wait
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Main Booking Button */}
      <button 
        onClick={() => onOpenModal && onOpenModal()}
        disabled={!isSystemRunning}
        className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 text-lg font-semibold rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500 shadow-sm hover:shadow-lg active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <Ticket size={20} />
        Book New Ride
      </button>

      {/* Quick Info */}
      <div className="text-center text-xs text-gray-500 space-y-1">
        <p>Click above to open the booking form</p>
        <p>Maximum 10 riders per booking</p>
      </div>
    </div>
  );
};