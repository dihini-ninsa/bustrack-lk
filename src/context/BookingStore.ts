// src/context/BookingStore.ts
// Global in-memory store — persists while app is running
 
export const BookingStore = {
  // Journey details
  from:        'Colombo Fort',
  to:          'Kandy',
  date:        'Today',
  time:        '06:00 AM',
  busType:     'Luxury',
 
  // Selected bus
  busName:     '',
  busNo:       '',
  departs:     '',
  arrives:     '',
  pricePerSeat: 0,
 
  // Selected seats
  seats:       [] as string[],
 
  // Payment totals
  ticketFare:  0,
  serviceFee:  50,
  grandTotal:  0,
};