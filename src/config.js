import rollerCoasterImg from './assets/download.jpg';
import ferrisWheelImg from './assets/download (1).jpg';

export const RIDES = {
  ROLLER_COASTER: {
    id: 'roller_coaster',
    name: 'Roller Coaster',
    capacity: 20,
    durationSec: 180, // 3 minutes
    color: 'bg-rose-500',
    icon: 'Ticket',
    image: rollerCoasterImg,
    fallbackImage: 'https://images.unsplash.com/photo-1572116469696-31de0f17cc34?w=400&h=250&fit=crop&auto=format&q=80',
    description: 'High-speed thrills and excitement'
  },
  FERRIS_WHEEL: {
    id: 'ferris_wheel',
    name: 'Ferris Wheel',
    capacity: 16,
    durationSec: 300, // 5 minutes 
    color: 'bg-emerald-500',
    icon: 'Circle',
    image: ferrisWheelImg,
    fallbackImage: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=250&fit=crop&auto=format&q=80',
    description: 'Scenic views and gentle rotation'
  }
};

export const INITIAL_STATE = {
  status: 'IDLE', 
  counters: {
    ridesRunning: 0,
    currentRiders: 0,
    totalBookings: 0,
  },
  logs: [],
  rideStates: {
    [RIDES.ROLLER_COASTER.id]: { activeRiders: [], queue: [] },
    [RIDES.FERRIS_WHEEL.id]: { activeRiders: [], queue: [] }
  },
  ticketConfirmation: {
    isVisible: false,
    ticketData: null
  }
};