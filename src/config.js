export const RIDES = {
  ROLLER_COASTER: {
    id: 'roller_coaster',
    name: 'Roller Coaster',
    capacity: 20,
    durationSec: 180, // 3 minutes
    color: 'bg-rose-500',
    icon: 'Ticket'
  },
  FERRIS_WHEEL: {
    id: 'ferris_wheel',
    name: 'Ferris Wheel',
    capacity: 16,
    durationSec: 300, // 5 minutes 
    color: 'bg-emerald-500',
    icon: 'Circle'
  }
};

export const INITIAL_STATE = {
  status: 'IDLE', // IDLE, RUNNING, PAUSED, EMERGENCY
  counters: {
    ridesRunning: 0,
    currentRiders: 0,
    totalBookings: 0,
  },
  logs: [], // Array of strings/objects
  // Ride specific state
  rideStates: {
    [RIDES.ROLLER_COASTER.id]: { activeRiders: [], queue: [] },
    [RIDES.FERRIS_WHEEL.id]: { activeRiders: [], queue: [] }
  }
};