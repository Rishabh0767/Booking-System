import { useState, useEffect } from 'react';
import { RIDES } from '../config';
import { useRideSystem } from '../context/RideContext';
import { Ticket, User, Users, X, Calendar, Clock, AlertTriangle, CheckCircle, Timer } from 'lucide-react';

export const BookingModal = ({ isOpen, onClose, onBookingSuccess }) => {
  const { state, addBooking } = useRideSystem();
  const [name, setName] = useState('');
  const [selectedRide, setSelectedRide] = useState(RIDES.ROLLER_COASTER.id);
  const [ticketCount, setTicketCount] = useState(1);
  const [step, setStep] = useState(1); // 1: Form, 2: Confirmation
  const [bookingData, setBookingData] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Reset form when modal opens/closes
  useEffect(() => {
    if (isOpen) {
      // Reset to initial state when opening
      setTimeout(() => {
        setStep(1);
        setBookingData(null);
        setIsSubmitting(false);
      }, 0);
    } else {
      // Reset form when closing
      setTimeout(() => {
        setName('');
        setTicketCount(1);
        setSelectedRide(RIDES.ROLLER_COASTER.id);
      }, 0);
    }
  }, [isOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (state.status !== 'RUNNING' || !name.trim()) return;
    
    setIsSubmitting(true);
    
    // Simulate booking process
    setTimeout(() => {
      const selectedRideConfig = Object.values(RIDES).find(r => r.id === selectedRide);
      const bookingId = Date.now(); // Simple booking ID
      
      addBooking(selectedRide, parseInt(ticketCount), name);
      
      setBookingData({
        id: bookingId,
        rideName: selectedRideConfig.name,
        customerName: name,
        count: parseInt(ticketCount),
        timestamp: new Date().toLocaleString()
      });
      
      setStep(2);
      setIsSubmitting(false);
      
      // Call success callback
      if (onBookingSuccess) {
        onBookingSuccess(selectedRideConfig.name, name, parseInt(ticketCount));
      }
    }, 1500);
  };

  const handleClose = () => {
    if (step === 2) {
      // Reset form completely when closing from confirmation
      setName('');
      setTicketCount(1);
      setSelectedRide(RIDES.ROLLER_COASTER.id);
      setStep(1);
      setBookingData(null);
    }
    onClose();
  };

  const isSystemRunning = state.status === 'RUNNING';
  const selectedRideConfig = Object.values(RIDES).find(r => r.id === selectedRide);
  const currentLoad = state.rideStates[selectedRide]?.activeRiders.reduce((acc, curr) => acc + curr.count, 0) || 0;
  const queueCount = state.rideStates[selectedRide]?.queue.reduce((acc, curr) => acc + curr.count, 0) || 0;
  const availableSeats = selectedRideConfig?.capacity - currentLoad || 0;
  const estimatedWaitTime = queueCount > 0 ? Math.ceil((queueCount / selectedRideConfig?.capacity) * (selectedRideConfig?.durationSec / 60)) : 0;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
      <div className={`bg-white rounded-2xl shadow-sm border border-gray-200/50 backdrop-blur-sm ${step === 1 ? 'max-w-lg' : 'max-w-2xl'} w-full max-h-[90vh] overflow-y-auto animate-scale-in`}>
        {step === 1 ? (
          <>
            {/* Enhanced Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg">
                  <Ticket size={20} className="text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-800">New Booking</h2>
                  <p className="text-sm text-gray-600">Reserve your spot on our amazing rides</p>
                </div>
              </div>
              <button 
                onClick={handleClose}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                <X size={20} className="text-gray-500" />
              </button>
            </div>

            {/* Enhanced Form */}
            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              {/* System Status Alert */}
              {!isSystemRunning && (
                <div className="flex items-center gap-3 p-4 bg-red-50 border border-red-200 rounded-xl">
                  <AlertTriangle size={20} className="text-red-600 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-red-800">System Offline</h4>
                    <p className="text-sm text-red-700">Please start park operations to enable bookings</p>
                  </div>
                </div>
              )}

              {/* Customer Name */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700 flex items-center gap-2">
                  <User size={16} />
                  Customer Name
                </label>
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  disabled={!isSystemRunning}
                  placeholder="Enter full name"
                  className="w-full px-4 py-3 text-base border border-gray-300 rounded-xl bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 disabled:opacity-50"
                  required
                />
              </div>

              {/* Enhanced Ride Selection */}
              <div className="space-y-3">
                <label className="block text-sm font-semibold text-gray-700">Select Ride</label>
                <div className="space-y-3">
                  {Object.values(RIDES).map(ride => {
                    const rideLoad = state.rideStates[ride.id]?.activeRiders.reduce((acc, curr) => acc + curr.count, 0) || 0;
                    const rideQueue = state.rideStates[ride.id]?.queue.reduce((acc, curr) => acc + curr.count, 0) || 0;
                    const isSelected = selectedRide === ride.id;
                    const rideAvailable = rideLoad < ride.capacity;
                    const waitTime = rideQueue > 0 ? Math.ceil((rideQueue / ride.capacity) * (ride.durationSec / 60)) : 0;
                    
                    return (
                      <div 
                        key={ride.id}
                        className={`bg-white rounded-2xl shadow-sm border border-gray-200/50 backdrop-blur-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 cursor-pointer hover:border-blue-200 hover:shadow-lg p-4 ${
                          isSelected 
                            ? 'border-blue-300 bg-blue-50 shadow-lg' 
                            : ''
                        }`}
                        onClick={() => setSelectedRide(ride.id)}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex items-start gap-3 flex-1">
                            <input 
                              type="radio"
                              name="ride"
                              value={ride.id}
                              checked={isSelected}
                              onChange={() => setSelectedRide(ride.id)}
                              className="mt-1 text-blue-600 focus:ring-blue-500"
                            />
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <span className="font-semibold text-gray-800">{ride.name}</span>
                              </div>
                              
                              <div className="grid grid-cols-2 gap-4 text-xs text-gray-600 mb-2">
                                <div className="flex items-center gap-1">
                                  <Timer size={12} />
                                  {ride.durationSec / 60} min ride
                                </div>
                                <div className="flex items-center gap-1">
                                  <Users size={12} />
                                  {rideLoad}/{ride.capacity} riders
                                </div>
                              </div>

                              {rideQueue > 0 && (
                                <div className="flex items-center gap-1 text-xs text-yellow-700 bg-yellow-100 px-2 py-1 rounded-full w-fit">
                                  <Clock size={10} />
                                  ~{waitTime} min wait
                                </div>
                              )}
                            </div>
                          </div>
                          
                          <div className={`w-3 h-3 rounded-full ${
                            !rideAvailable ? 'bg-red-500' : 
                            rideLoad > ride.capacity * 0.7 ? 'bg-yellow-500' : 'bg-green-500'
                          }`} title={
                            !rideAvailable ? 'Full' : 
                            rideLoad > ride.capacity * 0.7 ? 'Nearly Full' : 'Available'
                          } />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Number of Riders */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700 flex items-center gap-2">
                  <Users size={16} />
                  Number of Riders
                </label>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setTicketCount(Math.max(1, ticketCount - 1))}
                    disabled={!isSystemRunning || ticketCount <= 1}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 focus:ring-blue-500 shadow-sm hover:shadow-md w-10 h-10 p-0 disabled:opacity-50"
                  >
                    -
                  </button>
                  <input 
                    type="number" 
                    min="1" 
                    max="10"
                    value={ticketCount}
                    onChange={(e) => setTicketCount(Math.max(1, Math.min(10, parseInt(e.target.value) || 1)))}
                    disabled={!isSystemRunning}
                    className="w-full px-4 py-3 text-base border border-gray-300 rounded-xl bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 text-center w-20"
                  />
                  <button
                    type="button"
                    onClick={() => setTicketCount(Math.min(10, ticketCount + 1))}
                    disabled={!isSystemRunning || ticketCount >= 10}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 focus:ring-blue-500 shadow-sm hover:shadow-md w-10 h-10 p-0 disabled:opacity-50"
                  >
                    +
                  </button>
                </div>
                <p className="text-xs text-gray-500">Maximum 10 riders per booking</p>
              </div>

              {/* Enhanced Ride Info */}
              {selectedRideConfig && (
                <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-4 rounded-xl border border-gray-200">
                  <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                    <Calendar size={16} />
                    Booking Summary
                  </h4>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <div className="text-gray-600">Ride Duration</div>
                      <div className="font-semibold">{selectedRideConfig.durationSec / 60} minutes</div>
                    </div>
                    <div>
                      <div className="text-gray-600">Available Seats</div>
                      <div className="font-semibold text-green-600">{availableSeats}</div>
                    </div>
                    <div>
                      <div className="text-gray-600">Queue Status</div>
                      <div className="font-semibold">
                        {queueCount === 0 ? (
                          <span className="text-green-600">No wait</span>
                        ) : (
                          <span className="text-yellow-600">{queueCount} waiting</span>
                        )}
                      </div>
                    </div>
                    <div>
                      <div className="text-gray-600">Est. Wait Time</div>
                      <div className="font-semibold">
                        {estimatedWaitTime === 0 ? (
                          <span className="text-green-600">Immediate</span>
                        ) : (
                          <span className="text-yellow-600">~{estimatedWaitTime} min</span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Enhanced Submit Buttons */}
              <div className="flex gap-3 pt-2">
                <button 
                  type="button"
                  onClick={handleClose}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 focus:ring-blue-500 shadow-sm hover:shadow-md flex-1"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  disabled={!isSystemRunning || !name.trim() || isSubmitting}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500 shadow-sm hover:shadow-lg active:scale-95 flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <div className="flex items-center gap-2">
                      <div className="animate-spin rounded-full border-2 border-gray-200 border-t-blue-600 w-4 h-4"></div>
                      Processing...
                    </div>
                  ) : (
                    'Book Tickets'
                  )}
                </button>
              </div>
            </form>
          </>
        ) : (
          /* Enhanced Big Ticket Confirmation */
          <div className="relative">
            {/* Close Button */}
            <button 
              onClick={handleClose}
              className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 z-10"
            >
              <X size={20} className="text-gray-500" />
            </button>

            <div className="p-8 text-center space-y-8">
              {/* Big Success Animation */}
              <div className="space-y-6">
                <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center mx-auto shadow-lg animate-bounce">
                  <CheckCircle size={48} className="text-white" />
                </div>
                <div className="space-y-2">
                  <h1 className="text-4xl font-bold text-gray-800 mb-2">🎉 Booking Confirmed!</h1>
                  <p className="text-xl text-gray-600">Your tickets are ready for an amazing ride!</p>
                </div>
              </div>

              {/* Big Ticket Display */}
              {bookingData && (
                <div className="bg-gradient-to-br from-blue-50 via-white to-green-50 p-8 rounded-2xl border-2 border-dashed border-blue-300 shadow-xl mx-auto max-w-md">
                  {/* Ticket Header */}
                  <div className="text-center mb-6">
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-full text-sm font-bold mb-3">
                      <Ticket size={16} />
                      RIDE TICKET
                    </div>
                    <h2 className="text-2xl font-bold text-gray-800">RIDE NOW PARK</h2>
                    <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-green-500 mx-auto mt-2 rounded-full"></div>
                  </div>

                  {/* Ticket Details */}
                  <div className="space-y-4 text-left">
                    <div className="flex justify-between items-center py-2 border-b border-gray-200">
                      <span className="text-gray-600 font-medium">Booking ID:</span>
                      <span className="font-mono font-bold text-lg text-blue-600">#{bookingData.id}</span>
                    </div>
                    
                    <div className="flex justify-between items-center py-2 border-b border-gray-200">
                      <span className="text-gray-600 font-medium">Customer:</span>
                      <span className="font-bold text-lg text-gray-800">{bookingData.customerName}</span>
                    </div>
                    
                    <div className="flex justify-between items-center py-2 border-b border-gray-200">
                      <span className="text-gray-600 font-medium">Ride:</span>
                      <span className="font-bold text-lg text-green-600">{bookingData.rideName}</span>
                    </div>
                    
                    <div className="flex justify-between items-center py-2 border-b border-gray-200">
                      <span className="text-gray-600 font-medium">Tickets:</span>
                      <span className="font-bold text-lg text-orange-600">
                        {bookingData.count} {bookingData.count === 1 ? 'Person' : 'People'}
                      </span>
                    </div>
                    
                    <div className="flex justify-between items-center py-2">
                      <span className="text-gray-600 font-medium">Booked:</span>
                      <span className="font-semibold text-gray-700">{bookingData.timestamp}</span>
                    </div>
                  </div>

                  {/* Ticket Footer */}
                  <div className="mt-6 pt-4 border-t border-gray-200 text-center">
                    <p className="text-sm text-gray-500 mb-2">Present this confirmation at the ride entrance</p>
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
                      <CheckCircle size={12} />
                      CONFIRMED & READY
                    </div>
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-4 justify-center">
                <button 
                  onClick={handleClose}
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 text-lg font-semibold rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 bg-gradient-to-r from-blue-600 to-green-600 text-white hover:from-blue-700 hover:to-green-700 focus:ring-blue-500 shadow-lg hover:shadow-xl active:scale-95"
                >
                  <CheckCircle size={20} />
                  Awesome, Thanks!
                </button>
              </div>

              {/* Fun Message */}
              <div className="text-center space-y-2">
                <p className="text-lg font-medium text-gray-700">🎢 Get ready for the ride of your life!</p>
                <p className="text-sm text-gray-500">Check the live updates for your ride status</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};