# Amusement Park Management System

A React-based amusement park ride management system with real-time booking, queue management, live seat visualization, and operational tracking.

## Features

- **Real-time Ride Management**: Start/stop park operations with emergency controls
- **Smart Booking System**: Book tickets with customer name tracking and automatic capacity management
- **Live Seat Visualization**: Visual representation of occupied vs available seats for each ride
  - Roller Coaster: 4x5 grid layout showing individual car seats
  - Ferris Wheel: Circular layout with gondolas positioned around the wheel
- **Live Operational Dashboard**: Monitor ride status, capacity, and active riders with timers
- **Queue Management**: Automatic queue handling when rides reach capacity
- **Event Logging**: Comprehensive activity tracking with timestamps
- **Persistent State**: Session-based state persistence

## Getting Started

```bash
npm install
npm run dev
```

## How It Works

1. **Start the Park**: Click "START PARK RIDES" to begin operations
2. **Book Tickets**: Enter customer name, select ride, and number of riders
3. **Monitor Seats**: Watch the real-time seat visualization as bookings are made
4. **Track Progress**: See ride timers and queue status
5. **Emergency Controls**: Use emergency stop when needed

## Seat Visualization

- **Empty seats**: Light gray squares indicating available capacity
- **Occupied seats**: Red squares with pulsing animation showing booked seats
- **Real-time updates**: Seats update instantly as bookings are made and rides progress
- **Ride-specific layouts**: Different visual representations for each ride type

## Technical Details

- Built with React 18 and Vite
- Styled with Tailwind CSS
- Uses React Context for state management
- Session storage for persistence
- Real-time updates with 1-second intervals
- Animated seat status with CSS keyframes

## Ride Configuration

- **Roller Coaster**: 20 capacity, 3-minute duration, 4x5 seat grid
- **Ferris Wheel**: 16 capacity, 5-minute duration, circular gondola layout

Both rides support queue management, real-time capacity tracking, and live seat visualization.