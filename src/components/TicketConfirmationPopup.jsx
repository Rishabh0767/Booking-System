import { useEffect, useState } from 'react';
import { CheckCircle, Ticket, X, Calendar, Clock, User, Users } from 'lucide-react';

export const TicketConfirmationPopup = ({ isOpen, onClose, ticketData }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isOpen) {
      // Trigger entrance animation
      setTimeout(() => setIsVisible(true), 10);
    } else {
      setIsVisible(false);
    }
  }, [isOpen]);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(() => {
      onClose();
    }, 300);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div 
        className={`
          bg-white rounded-2xl shadow-2xl border border-gray-200/50 backdrop-blur-sm 
          max-w-lg w-full max-h-[90vh] overflow-y-auto
          transition-all duration-300 ease-out
          ${isVisible ? 'scale-100 opacity-100 translate-y-0' : 'scale-95 opacity-0 translate-y-4'}
        `}
      >
        {/* Close Button */}
        <button 
          onClick={handleClose}
          className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 z-10"
        >
          <X size={20} className="text-gray-500" />
        </button>

        <div className="p-8 text-center space-y-8">
          {/* Success Animation */}
          <div className="space-y-6">
            <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center mx-auto shadow-lg animate-bounce">
              <CheckCircle size={48} className="text-white" />
            </div>
            <div className="space-y-2">
              <h1 className="text-4xl font-bold text-gray-800 mb-2">🎉 Ticket Confirmed!</h1>
              <p className="text-xl text-gray-600">Your ride awaits - get ready for an amazing experience!</p>
            </div>
          </div>

          {/* Ticket Display */}
          {ticketData && (
            <div className="bg-gradient-to-br from-blue-50 via-white to-green-50 p-8 rounded-2xl border-2 border-dashed border-blue-300 shadow-xl mx-auto">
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
                  <span className="text-gray-600 font-medium flex items-center gap-2">
                    <Calendar size={16} />
                    Booking ID:
                  </span>
                  <span className="font-mono font-bold text-lg text-blue-600">#{ticketData.id}</span>
                </div>
                
                <div className="flex justify-between items-center py-2 border-b border-gray-200">
                  <span className="text-gray-600 font-medium flex items-center gap-2">
                    <User size={16} />
                    Customer:
                  </span>
                  <span className="font-bold text-lg text-gray-800">{ticketData.customerName}</span>
                </div>
                
                <div className="flex justify-between items-center py-2 border-b border-gray-200">
                  <span className="text-gray-600 font-medium flex items-center gap-2">
                    <Ticket size={16} />
                    Ride:
                  </span>
                  <span className="font-bold text-lg text-green-600">{ticketData.rideName}</span>
                </div>
                
                <div className="flex justify-between items-center py-2 border-b border-gray-200">
                  <span className="text-gray-600 font-medium flex items-center gap-2">
                    <Users size={16} />
                    Tickets:
                  </span>
                  <span className="font-bold text-lg text-orange-600">
                    {ticketData.count} {ticketData.count === 1 ? 'Person' : 'People'}
                  </span>
                </div>
                
                <div className="flex justify-between items-center py-2">
                  <span className="text-gray-600 font-medium flex items-center gap-2">
                    <Clock size={16} />
                    Booked:
                  </span>
                  <span className="font-semibold text-gray-700">{ticketData.timestamp}</span>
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

          {/* Action Button */}
          <div className="flex justify-center">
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
    </div>
  );
};