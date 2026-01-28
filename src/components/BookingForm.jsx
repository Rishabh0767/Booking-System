import React, { useState } from 'react';
import { RIDES } from '../config';
import { useRideSystem } from '../context/RideContext';

export const BookingForm = () => {
  const { state, addBooking } = useRideSystem();
  const [selectedRide, setSelectedRide] = useState(RIDES.ROLLER_COASTER.id);
  const [ticketCount, setTicketCount] = useState(1);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (state.status !== 'RUNNING') return; // Prevent if stopped
    addBooking(selectedRide, parseInt(ticketCount));
    setTicketCount(1); // Reset
  };

  const isSystemRunning = state.status === 'RUNNING';

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
      <h3 className="text-lg font-bold text-gray-800 mb-4">New Booking</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Select Ride</label>
          <select 
            value={selectedRide}
            onChange={(e) => setSelectedRide(e.target.value)}
            disabled={!isSystemRunning}
            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none disabled:bg-gray-100"
          >
            <option value={RIDES.ROLLER_COASTER.id}>{RIDES.ROLLER_COASTER.name}</option>
            <option value={RIDES.FERRIS_WHEEL.id}>{RIDES.FERRIS_WHEEL.name}</option>
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Number of Riders</label>
          <input 
            type="number" 
            min="1" 
            max="50"
            value={ticketCount}
            onChange={(e) => setTicketCount(e.target.value)}
            disabled={!isSystemRunning}
            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none disabled:bg-gray-100"
          />
        </div>

        <button 
          type="submit" 
          disabled={!isSystemRunning}
          className="w-full bg-brand-600 hover:bg-brand-700 disabled:bg-gray-300 text-white font-bold py-2 px-4 rounded-lg transition-colors"
        >
          Book Ticket
        </button>
        {!isSystemRunning && <p className="text-xs text-red-500 text-center">Start rides to book.</p>}
      </form>
    </div>
  );
};