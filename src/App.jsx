import { useState } from 'react';
import { RideProvider, useRideSystem } from './context/RideContext';
import { RIDES } from './config';
import { RideCard } from './components/RideCard';
import { BookingForm } from './components/BookingForm';
import { BookingModal } from './components/BookingModal';
import { TicketConfirmationPopup } from './components/TicketConfirmationPopup';
import { ToastContainer } from './components/Toast';
import { useToast } from './hooks/useToast';
import { Activity, PauseOctagon, Play, ChevronDown, ChevronUp, Plus, Ticket } from 'lucide-react';

// Live Updates Component
const LiveUpdatesSection = ({ logs }) => {
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <div className="flex-1 p-6 bg-white">
      <div 
        className="flex items-center justify-between cursor-pointer mb-4 p-3 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl border border-gray-200 hover:from-gray-100 hover:to-gray-200 transition-all duration-200"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
          <div className="p-2 bg-blue-100 rounded-lg">
            <Activity size={16} className="text-blue-600" />
          </div>
          Live Updates
          <div className={`w-2 h-2 rounded-full ${logs.length > 0 ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`} />
        </h3>
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-500">{logs.length} events</span>
          <div className="p-1 hover:bg-gray-200 rounded transition-colors">
            {isExpanded ? <ChevronUp size={16} className="text-gray-600" /> : <ChevronDown size={16} className="text-gray-600" />}
          </div>
        </div>
      </div>
      
      <div className={`transition-all duration-500 ease-in-out ${isExpanded ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'} overflow-hidden`}>
        <div className="space-y-3 max-h-96 overflow-y-auto scrollbar-hide">
          {logs.length === 0 ? (
            <div className="text-gray-400 text-center py-8">
              <Activity size={32} className="mx-auto mb-2 opacity-50" />
              <p>No activity yet. Start park operations to see live updates.</p>
            </div>
          ) : (
            logs.slice(0, 10).map((log, index) => (
              <div key={log.id} className={`log-entry group relative ${
                log.type === 'success' ? 'log-entry-success' :
                log.type === 'warning' ? 'log-entry-warning' :
                log.type === 'error' ? 'log-entry-error' :
                'log-entry-info'
              } p-4 rounded-xl border transition-all duration-300 hover:shadow-sm ${
                index === 0 ? 'ring-2 ring-blue-200 shadow-lg' : ''
              }`}>
                <div className="flex items-start gap-3">
                  <div className="text-xs text-gray-500 font-mono min-w-0 flex-shrink-0">
                    {new Date(log.id).toLocaleTimeString()}
                  </div>
                  <div className="text-sm text-gray-800 flex-1 min-w-0 font-medium">
                    {log.msg}
                  </div>
                  <div className={`text-xs px-2 py-1 rounded-full flex-shrink-0 ${
                    log.type === 'success' ? 'bg-green-100 text-green-800 border border-green-200' :
                    log.type === 'warning' ? 'bg-yellow-100 text-yellow-800 border border-yellow-200' :
                    log.type === 'error' ? 'bg-red-100 text-red-800 border border-red-200' :
                    'bg-blue-100 text-blue-800 border border-blue-200'
                  }`}>
                    {log.type === 'success' ? (
                      log.msg.includes('Park Operations Started') ? 'System' :
                      log.msg.includes('Time Over') ? 'Completed' : 'Success'
                    ) :
                     log.type === 'warning' ? 'Queue' :
                     log.type === 'error' ? 'Emergency' :
                     'Info'}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

const Dashboard = () => {
  const { state, startPark, emergencyStop, showTicketConfirmation, hideTicketConfirmation } = useRideSystem();
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const toast = useToast();

  const handleStartPark = () => {
    startPark();
    toast.success('Park operations started successfully!', {
      title: 'System Active',
      duration: 1000
    });
  };

  const handleEmergencyStop = () => {
    emergencyStop();
    toast.error('Emergency stop activated - All rides stopped', {
      title: 'Emergency Stop',
      duration: 1000 
    });
  };

  const handleBookingSuccess = (rideName, customerName, count) => {
    toast.success(`${count} ticket${count > 1 ? 's' : ''} booked for ${customerName}`, {
      title: `${rideName} Booking Confirmed`,
      duration: 2000
    });
    setIsBookingModalOpen(false);
    
    // Show the ticket confirmation popup
    const ticketData = {
      id: Date.now(),
      rideName,
      customerName,
      count,
      timestamp: new Date().toLocaleString()
    };
    showTicketConfirmation(ticketData);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Three Panel Layout */}
      <div className="flex h-screen">
        {/* Left Sidebar - Ride Cards */}
        <div className="w-80 bg-white border-r border-gray-200 flex flex-col shadow-lg">
          {/* Left Header - Single Line */}
          <div className="p-4 border-b border-gray-200 bg-gradient-to-r from-blue-500 to-blue-600">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white/20 rounded-xl backdrop-blur-sm">
                  <Activity size={20} className="text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-white">Ride Now</h1>
                  <p className="text-white/80 text-sm">Live Operations</p>
                </div>
              </div>
              
              {/* System Status Badge */}
              <div className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-full border ${
                state.status === 'RUNNING' ? 'bg-green-100 text-green-800 border-green-200' : 
                state.status === 'EMERGENCY' ? 'bg-red-100 text-red-800 border-red-200' : 
                'bg-white/20 text-white border-white/30'
              }`}>
                <div className={`w-2 h-2 rounded-full ${
                  state.status === 'RUNNING' ? 'bg-green-500 animate-pulse' : 
                  state.status === 'EMERGENCY' ? 'bg-red-500 animate-pulse' : 
                  'bg-white/60'
                }`} />
                {state.status === 'RUNNING' ? 'Active' : 
                 state.status === 'EMERGENCY' ? 'Emergency' : 
                 'Idle'}
              </div>
            </div>
          </div>

          {/* Control Buttons Section */}
          <div className="p-4 border-b border-gray-200 bg-gray-50">
            <div className="space-y-2">
              {state.status === 'IDLE' || state.status === 'EMERGENCY' ? (
                <button 
                  onClick={handleStartPark}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-base font-semibold rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 bg-green-600 text-white hover:bg-green-700 focus:ring-green-500 shadow-sm hover:shadow-lg active:scale-95"
                >
                  <Play size={16} />
                  START PARK RIDES
                </button>
              ) : (
                <button 
                  onClick={handleEmergencyStop}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-base font-semibold rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 bg-red-600 text-white hover:bg-red-700 focus:ring-red-500 shadow-sm hover:shadow-lg active:scale-95 animate-pulse"
                >
                  <PauseOctagon size={16} />
                  EMERGENCY STOP
                </button>
              )}
              
              {/* Demo Ticket Confirmation Button */}
              <button 
                onClick={() => {
                  const demoTicketData = {
                    id: Date.now(),
                    rideName: 'Roller Coaster',
                    customerName: 'Demo User',
                    count: 2,
                    timestamp: new Date().toLocaleString()
                  };
                  showTicketConfirmation(demoTicketData);
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 bg-blue-100 text-blue-700 hover:bg-blue-200 focus:ring-blue-500 border border-blue-200"
              >
                <Ticket size={14} />
                Demo Ticket Popup
              </button>
            </div>
            
            {/* Last Updated Info */}
            <div className="mt-3 text-center">
              <span className="text-xs text-gray-500">
                Last updated: {new Date().toLocaleTimeString()}
              </span>
            </div>
          </div>

          {/* Ride Cards */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-gray-50 to-white">
            <div className="space-y-4 animate-fade-in">
            {Object.values(RIDES).map(ride => {
              return (
                <RideCard 
                  key={ride.id}
                  rideConfig={ride} 
                  rideState={state.rideStates[ride.id]}
                  compact={true}
                />
              );
            })}
            </div>
          </div>
        </div>

        {/* Center Panel - Dashboard */}
        <div className="flex-1 bg-white flex flex-col">
          {/* Center Header */}
          <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-gray-50 to-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-2 flex items-center gap-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <Activity size={20} className="text-blue-600" />
                  </div>
                  Dashboard
                </h2>
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${
                    state.status === 'RUNNING' ? 'bg-green-500 animate-pulse' : 
                    state.status === 'EMERGENCY' ? 'bg-red-500 animate-pulse' : 
                    'bg-gray-500'
                  }`} />
                  <span className="text-gray-600 text-sm">
                    {state.status === 'RUNNING' ? 'System Active' : 
                     state.status === 'EMERGENCY' ? 'Emergency Mode' : 
                     'System Idle'}
                  </span>
                </div>
              </div>
              
              {/* Queue Status */}
              <div className="text-right">
                <div className="text-sm text-gray-500">Queue:</div>
                <div className="flex items-center gap-4 text-sm">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-full bg-yellow-100 text-yellow-800 border border-yellow-200">
                    {Object.values(state.rideStates).reduce((acc, ride) => 
                      acc + ride.queue.reduce((sum, q) => sum + q.count, 0), 0
                    )} Waiting
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced Stats Bar */}
          <div className="p-6 border-b border-gray-200 animate-fade-in">
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl border border-blue-200 hover:shadow-md transition-all duration-300 hover:-translate-y-1">
                <div className="text-2xl font-bold text-blue-700">{state.counters.ridesRunning}</div>
                <div className="text-xs text-blue-600 font-medium">Rides Running</div>
              </div>
              <div className="text-center p-4 bg-gradient-to-br from-green-50 to-green-100 rounded-xl border border-green-200 hover:shadow-md transition-all duration-300 hover:-translate-y-1">
                <div className="text-2xl font-bold text-green-700">{state.counters.currentRiders}</div>
                <div className="text-xs text-green-600 font-medium">Current Riders</div>
              </div>
              <div className="text-center p-4 bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl border border-orange-200 hover:shadow-md transition-all duration-300 hover:-translate-y-1">
                <div className="text-2xl font-bold text-orange-700">{state.counters.totalBookings}</div>
                <div className="text-xs text-orange-600 font-medium">Total Bookings</div>
              </div>
            </div>
          </div>

          {/* Live Updates - Collapsible */}
          <LiveUpdatesSection logs={state.logs} />
        </div>

        {/* Right Sidebar - Booking Form */}
        <div className="w-80 bg-white border-l border-gray-200 flex flex-col shadow-lg">
          {/* Right Header - Single Line */}
          <div className="p-4 border-b border-gray-200 bg-gradient-to-r from-blue-500 to-blue-600">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-1 bg-white/20 rounded-lg">
                  <Plus size={16} className="text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Book a Ride</h3>
                </div>
              </div>
              
              {/* Booking Status */}
              <div className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-full border ${
                state.status === 'RUNNING' ? 'bg-green-100 text-green-800 border-green-200' : 
                'bg-white/20 text-white border-white/30'
              }`}>
                {state.status === 'RUNNING' ? 'Available' : 'Offline'}
              </div>
            </div>
          </div>

          {/* Booking Status Info */}
          <div className="p-3 bg-gray-50 border-b border-gray-200">
            <div className="text-sm text-gray-600 text-center">
              {state.status !== 'RUNNING' ? 'Start park operations to enable booking' : 'Select ride and enter details below'}
            </div>
          </div>

          {/* Booking Form */}
          <div className="flex-1 p-4 bg-gradient-to-b from-gray-50 to-white overflow-y-auto">
            <BookingForm 
              onOpenModal={() => setIsBookingModalOpen(true)}
            />
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      <BookingModal 
        isOpen={isBookingModalOpen} 
        onClose={() => setIsBookingModalOpen(false)}
        onBookingSuccess={handleBookingSuccess}
      />

      {/* Ticket Confirmation Popup */}
      <TicketConfirmationPopup 
        isOpen={state.ticketConfirmation?.isVisible || false}
        onClose={hideTicketConfirmation}
        ticketData={state.ticketConfirmation?.ticketData}
      />

      {/* Toast Notifications */}
      <ToastContainer toasts={toast.toasts} onRemove={toast.removeToast} />
    </div>
  );
};

const App = () => (
  <RideProvider>
    <Dashboard />
  </RideProvider>
);

export default App;