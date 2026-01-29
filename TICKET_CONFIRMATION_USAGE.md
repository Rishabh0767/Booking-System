# Ticket Confirmation Popup Usage Guide

## Overview
The ticket confirmation popup is a centered modal that displays ticket details after a successful booking. It provides a professional, animated confirmation experience for users.

## Features
- ✅ Centered on screen with backdrop blur
- ✅ Smooth entrance/exit animations
- ✅ Professional ticket design with dashed border
- ✅ Complete booking details display
- ✅ Responsive design
- ✅ Accessible with keyboard navigation

## How to Use

### 1. Automatic Display (After Booking)
The popup automatically appears after completing a booking through the BookingModal:
1. Fill out the booking form
2. Submit the booking
3. The ticket confirmation popup will appear automatically

### 2. Manual Display (Programmatic)
You can trigger the popup manually using the context functions:

```javascript
import { useRideSystem } from './context/RideContext';

const { showTicketConfirmation, hideTicketConfirmation } = useRideSystem();

// Show ticket confirmation
const ticketData = {
  id: 12345,
  rideName: 'Roller Coaster',
  customerName: 'John Doe',
  count: 2,
  timestamp: new Date().toLocaleString()
};
showTicketConfirmation(ticketData);

// Hide ticket confirmation
hideTicketConfirmation();
```

### 3. Demo Button
A demo button has been added to the control panel for testing purposes. Click "Demo Ticket Popup" to see the confirmation in action.

## Ticket Data Structure
```javascript
{
  id: number,           // Unique booking ID
  rideName: string,     // Name of the ride
  customerName: string, // Customer's name
  count: number,        // Number of tickets/people
  timestamp: string     // Booking timestamp
}
```

## Styling
The popup uses:
- Tailwind CSS for styling
- Lucide React icons
- Gradient backgrounds
- Smooth animations
- Professional ticket design with dashed borders

## Accessibility
- Keyboard navigation support
- Focus management
- Screen reader friendly
- Proper ARIA attributes
- High contrast colors

## Integration
The popup is integrated into:
- `RideContext` for state management
- `App.jsx` for rendering
- `BookingModal` for automatic triggering after successful bookings

The popup appears above all other content with a high z-index (z-50) and includes a backdrop blur effect for better focus.