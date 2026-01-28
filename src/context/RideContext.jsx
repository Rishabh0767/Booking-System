import React, { createContext, useContext, useEffect, useReducer, useRef } from 'react';
import { RIDES, INITIAL_STATE } from '../config';

const RideContext = createContext();

// --- Actions ---
const ACTIONS = {
  START_PARK: 'START_PARK',
  EMERGENCY_STOP: 'EMERGENCY_STOP',
  ADD_BOOKING: 'ADD_BOOKING',
  TICK: 'TICK',
};

// --- Helper: Load/Save to Session Storage ---
const loadState = () => {
  const saved = sessionStorage.getItem('rideAppState');
  return saved ? JSON.parse(saved) : INITIAL_STATE;
};

// --- Reducer Logic ---
const rideReducer = (state, action) => {
  switch (action.type) {
    case ACTIONS.START_PARK:
      return {
        ...state,
        status: 'RUNNING',
        counters: { ...state.counters, ridesRunning: 2 }
      };

    case ACTIONS.EMERGENCY_STOP:
      return {
        ...state,
        status: 'EMERGENCY',
        counters: { ...state.counters, ridesRunning: 0 }
      };

    case ACTIONS.ADD_BOOKING: {
      const { rideId, count, name } = action.payload;
      const rideConfig = Object.values(RIDES).find(r => r.id === rideId);
      const currentRideState = state.rideStates[rideId];

      // Calculate current capacity
      const currentLoad = currentRideState.activeRiders.reduce((sum, r) => sum + r.count, 0);
      const availableSeats = rideConfig.capacity - currentLoad;

      let newActive = [...currentRideState.activeRiders];
      let newQueue = [...currentRideState.queue];
      let logMsg = '';

      // Logic: Split riders between Active and Queue
      const takingSeats = Math.min(count, availableSeats); // How many fit now?
      const toQueue = count - takingSeats; // How many wait?

      if (takingSeats > 0) {
        newActive.push({
          bookingId: state.counters.totalBookings + 1,
          count: takingSeats,
          remainingTime: rideConfig.durationSec,
          totalTime: rideConfig.durationSec,
          name: name
        });
        logMsg = `Booking ${state.counters.totalBookings + 1} (${name}) - ${takingSeats} seats booked for ${rideConfig.name}`;
      }

      if (toQueue > 0) {
        newQueue.push({
          bookingId: state.counters.totalBookings + 1,
          count: toQueue,
          name: name,
          // Timer doesn't start for queue
        });
        if (takingSeats > 0) logMsg += ` & ${toQueue} moved to Queue`;
        else logMsg = `Booking ${state.counters.totalBookings + 1} (${name}) - ${toQueue} added to Queue (${rideConfig.name} Full)`;
      }

      const newLogs = [{ id: Date.now(), msg: logMsg, type: 'info' }, ...state.logs];

      return {
        ...state,
        counters: {
          ...state.counters,
          totalBookings: state.counters.totalBookings + 1,
          currentRiders: state.counters.currentRiders + takingSeats 
        },
        logs: newLogs,
        rideStates: {
          ...state.rideStates,
          [rideId]: { activeRiders: newActive, queue: newQueue }
        }
      };
    }

    case ACTIONS.TICK: {
      if (state.status !== 'RUNNING') return state;

      let newState = { ...state };
      let logsToAdd = [];

      Object.keys(state.rideStates).forEach(rideId => {
        const rideConfig = Object.values(RIDES).find(r => r.id === rideId);
        let rideData = { ...newState.rideStates[rideId] };
        
        // 1. Decrement Timers for Active Riders
        // We filter out finished rides in the next step, but first let's decrease time
        rideData.activeRiders = rideData.activeRiders.map(rider => ({
          ...rider,
          remainingTime: rider.remainingTime - 1
        }));

        // 2. Check for Completions
        const finishedRiders = rideData.activeRiders.filter(r => r.remainingTime <= 0);
        const ongoingRiders = rideData.activeRiders.filter(r => r.remainingTime > 0);

        if (finishedRiders.length > 0) {
          finishedRiders.forEach(r => {
            logsToAdd.push({ 
              id: Date.now() + Math.random(), 
              msg: `Booking ${r.bookingId} - Time Over (${rideConfig.name})`, 
              type: 'success' 
            });
            newState.counters.currentRiders -= r.count;
          });
        }

        // 3. Queue Management (Move Queue to Active if space exists)
        let currentLoad = ongoingRiders.reduce((sum, r) => sum + r.count, 0);
        let availableSpace = rideConfig.capacity - currentLoad;
        let nextQueue = [...rideData.queue];
        let nextActive = [...ongoingRiders];

        while (availableSpace > 0 && nextQueue.length > 0) {
          const headOfQueue = nextQueue[0];
          
          if (headOfQueue.count <= availableSpace) {
            // Move entire group
            nextActive.push({
              ...headOfQueue,
              remainingTime: rideConfig.durationSec,
              totalTime: rideConfig.durationSec
            });
            availableSpace -= headOfQueue.count;
            newState.counters.currentRiders += headOfQueue.count;
            logsToAdd.push({
              id: Date.now() + Math.random(), 
              msg: `${headOfQueue.count} riders moved from Queue to ${rideConfig.name}`, 
              type: 'warning'
            });
            nextQueue.shift(); // Remove from queue
          } else {
            // Split group (Optional per requirements, but good for efficiency)
            // Requirement says "Riders are split into... Queue riders automatically move".
            // Let's assume we fill every seat possible.
            const moving = availableSpace;
            const staying = headOfQueue.count - availableSpace;

            nextActive.push({
              bookingId: headOfQueue.bookingId,
              count: moving,
              remainingTime: rideConfig.durationSec,
              totalTime: rideConfig.durationSec
            });
            
            newState.counters.currentRiders += moving;
            logsToAdd.push({
               id: Date.now() + Math.random(), 
               msg: `${moving} riders moved from Queue to ${rideConfig.name} (Partial)`, 
               type: 'warning'
            });

            // Update the queue item to reflect remaining count
            nextQueue[0] = { ...headOfQueue, count: staying };
            availableSpace = 0;
          }
        }

        newState.rideStates[rideId] = {
          activeRiders: nextActive,
          queue: nextQueue
        };
      });

      if (logsToAdd.length > 0) {
        newState.logs = [...logsToAdd, ...newState.logs];
      }

      return newState;
    }

    default:
      return state;
  }
};

export const RideProvider = ({ children }) => {
  const [state, dispatch] = useReducer(rideReducer, INITIAL_STATE, loadState);
  const timerRef = useRef(null);

  // Persistence Effect
  useEffect(() => {
    sessionStorage.setItem('rideAppState', JSON.stringify(state));
  }, [state]);

  // Timer Effect
  useEffect(() => {
    if (state.status === 'RUNNING') {
      timerRef.current = setInterval(() => {
        dispatch({ type: ACTIONS.TICK });
      }, 1000); // 1 Second tick
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [state.status]);

  const startPark = () => dispatch({ type: ACTIONS.START_PARK });
  const emergencyStop = () => dispatch({ type: ACTIONS.EMERGENCY_STOP });
  const addBooking = (rideId, count) => dispatch({ type: ACTIONS.ADD_BOOKING, payload: { rideId, count } });

  return (
    <RideContext.Provider value={{ state, startPark, emergencyStop, addBooking }}>
      {children}
    </RideContext.Provider>
  );
};

export const useRideSystem = () => useContext(RideContext);