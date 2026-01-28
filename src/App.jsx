import React from 'react';
import { RideProvider, useRideSystem } from './context/RideContext';
import { RIDES } from './config';
import { StatCard } from './components/StatCard';
import { RideCard } from './components/RideCard';
import { BookingForm } from './components/BookingForm';
import { LogsPanel } from './components/LogsPanel';
import { Zap, Activity, Users, Ticket, PauseOctagon, Play } from 'lucide-react';

const Dashboard = () => {
  const { state, startPark, emergencyStop } = useRideSystem();

  return (
    <div className="min-h-screen p-6 max-w-7xl mx-auto">
      {/* Header & Controls */}
      <header className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Amusement Park Ops</h1>
          <p className="text-gray-500">Ride Management & Booking System</p>
        </div>

        <div className="flex gap-4">
          {state.status === 'IDLE' || state.status === 'EMERGENCY' ? (
            <button 
              onClick={startPark}
              className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-bold shadow-lg transition-transform active:scale-95"
            >
              <Play size={20} /> START PARK RIDES
            </button>
          ) : (
            <button 
              onClick={emergencyStop}
              className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-bold shadow-lg animate-pulse"
            >
              <PauseOctagon size={20} /> EMERGENCY STOP
            </button>
          )}
        </div>
      </header>

      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatCard 
          title="Rides Running" 
          value={state.counters.ridesRunning} 
          icon={Zap} 
          color={state.counters.ridesRunning > 0 ? "bg-green-500" : "bg-red-500"} 
        />
        <StatCard 
          title="Current Riders" 
          value={state.counters.currentRiders} 
          icon={Users} 
          color="bg-blue-500" 
        />
        <StatCard 
          title="Total Bookings" 
          value={state.counters.totalBookings} 
          icon={Ticket} 
          color="bg-purple-500" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Ride Controls & Status */}
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <Activity size={20} /> Live Operations
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <RideCard 
              rideConfig={RIDES.ROLLER_COASTER} 
              rideState={state.rideStates[RIDES.ROLLER_COASTER.id]} 
            />
            <RideCard 
              rideConfig={RIDES.FERRIS_WHEEL} 
              rideState={state.rideStates[RIDES.FERRIS_WHEEL.id]} 
            />
          </div>
        </div>

        {/* Right Column: Booking & Logs */}
        <div className="space-y-6">
          <BookingForm />
          <LogsPanel />
        </div>
      </div>
    </div>
  );
};

const App = () => (
  <RideProvider>
    <Dashboard />
  </RideProvider>
);

export default App;