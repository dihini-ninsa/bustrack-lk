# 🚌 BusTrack LK — Highway Bus Tracking App

> A full-featured mobile application for tracking and booking highway buses across Sri Lanka, built with React Native and Expo.

---
## 🌟 Features

### 🏠 Home Page
- Hero section with live tracking badge, headline and call-to-action buttons
- About section explaining the app with a visual Colombo → Kandy route card
- Features grid showcasing all 6 key features
- "How it works" section with 4-step guide
- Stats row — 250+ routes, 1,200+ buses, 30s refresh, 24/7 support
- Register and Login navigation buttons

### 📝 Register & Login
- Full name, email, Sri Lankan phone number (10 digits), password fields
- Password strength meter — Weak / Fair / Good / Strong
- Show/hide password toggle
- Phone number limited to exactly 10 digits with live counter
- Terms & Conditions checkbox
- Form validation with inline error messages
- Navigation between Register, Login and Home

### 🗺️ Journey Planner
- From & To city selector (15 Sri Lankan cities)
- ⇅ Swap button to reverse the route
- Date picker — next 30 days
- Time picker — 30-minute slots from 5:00 AM to 7:30 PM
- Bus type selector — Luxury or Semi-Luxury
- Popular routes quick-select chips
- Summary strip showing full trip before searching
- All selections saved to global BookingStore

### 🚌 Bus Results
- 5 buses with real operator names, bus numbers, and routes
- Filter by All / Luxury / Semi-Luxury
- Sort by Time / Price / Seats / Rating
- Each bus card shows:
  - Operator name and bus number
  - Departure and arrival times with duration
  - Amenities chips (AC, USB, WiFi, Recliner, Snacks)
  - Colour-coded seat availability bar (green/yellow/red)
  - Star rating
  - Price per seat
  - "Almost full!" warning when seats ≤ 5
- Selecting a bus saves all details to BookingStore

### 💺 Seat Selection
- Visual bus layout — A B | aisle | C D columns, 9 rows
- Colour coded seats:
  - 🟩 Teal — Your selection
  - 🔴 Red — Booked (not selectable)
  - ⬜ Grey — Available
- Tap to select or deselect (max 5 seats)
- Selected seats shown as chips below the map
- Live price calculation (seats × price per seat)
- Sticky bottom bar with seat count, total (incl. service fee) and confirm button
- All seat and price data saved to BookingStore

### 💳 Payment
- Booking summary with real data from BookingStore:
  - Route, bus, departure, seat(s), number of seats
  - Ticket fare breakdown (seats × price)
  - Service fee Rs. 50
  - Grand total
- 3 payment methods:
  - 💳 Card — live card preview that updates as you type, cardholder name, card number (auto-formats), expiry (MM/YY with month validation 01–12), CVV
  - 🏦 Bank Transfer — account details and reference number
  - 💵 Cash at Counter — booking ID to present at terminal
- Expiry date validation — rejects invalid months and expired cards
- SSL security badge
- Pay button shows real total amount

### ✅ Payment Success
- Animated green check circle with spring + pulse effect
- Fade and slide-up animation for all content
- Gold booking ID banner
- Styled bus ticket with:
  - Route display (From → To)
  - Dashed tear line with circle cutouts
  - 8-field details grid (seat, bus, times, type, route)
- Payment breakdown with ✓ PAID badge
- "What's Next" steps
- Share booking via native share sheet
- Track My Bus and Back to Home buttons

### 📍 Live Tracking
- Dynamic route stops based on selected journey:
  - Colombo → Kandy
  - Colombo → Galle
  - Colombo → Jaffna
  - Colombo → Matara
  - Kandy → Badulla
  - Jaffna → Anuradhapura
  - Kurunegala → Anuradhapura
- Custom map built with Views and positioning:
  - Teal road for completed segments
  - Grey road for remaining segments
  - Gold dot for current stop
  - Teal dots for completed stops
- 🚌 Bus marker with pulse animation
- Ping animation on every location update
- "Updated X seconds ago" badge
- Bus simulates movement every 30 seconds
- 4 stats cards — ETA, Speed, Current stop, Next stop
- Bus details card with real BookingStore data
- Expandable route progress list
- Notifications alert card
- Call Driver and My Ticket action buttons

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React Native | Mobile app framework |
| Expo | Development platform and build tools |
| Expo Router | File-based navigation (Stack) |
| TypeScript | Type-safe development |
| React Native Safe Area Context | Status bar and notch handling |
| React Native Reanimated | Smooth animations |
| Expo Share | Native share sheet |
| Custom BookingStore | Lightweight global state (no Redux) |

---

## 📁 Project Structure

```
src/
├── app/                        # All screens (Expo Router)
│   ├── _layout.tsx             # Root Stack navigator
│   ├── index.tsx               # Home page
│   ├── register.tsx            # Register screen
│   ├── login.tsx               # Login screen
│   ├── journey-planner.tsx     # Journey search form
│   ├── bus-results.tsx         # Available buses list
│   ├── seat-selection.tsx      # Seat map
│   ├── payment.tsx             # Payment screen
│   ├── payment-success.tsx     # Booking confirmation
│   └── live-tracking.tsx       # Live bus tracking
├── context/
│   └── BookingStore.ts         # Global in-memory state
├── components/                 # Reusable components
├── constants/                  # Theme and colors
└── hooks/                      # Custom hooks
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- Expo Go app on your phone OR Android/iOS emulator

### Installation

```bash
# Clone the repository
git clone https://github.com/dihini-ninsa/bustrack-lk.git

# Navigate to the project
cd bustrack-lk

# Install dependencies
npm install

# Start the development server
npx expo start --clear
```

### Running on your device
- **Android emulator** — press `a` in the terminal
- **iOS simulator** — press `i` in the terminal
- **Physical device** — scan the QR code with the Expo Go app

---

## 🗺️ Supported Routes

| Route | Duration | Distance |
|---|---|---|
| Colombo Fort → Kandy | 2h 30m | 116 km |
| Colombo Fort → Galle | 2h 00m | 119 km |
| Colombo Fort → Jaffna | 6h 00m | 396 km |
| Colombo Fort → Matara | 3h 00m | 160 km |
| Kandy → Badulla | 3h 00m | 155 km |
| Jaffna → Anuradhapura | 2h 30m | 212 km |
| Kurunegala → Anuradhapura | 2h 00m | 118 km |

---

## 🎨 Design System

| Token | Color | Usage |
|---|---|---|
| Navy | `#0B1F3A` | Primary background, headers |
| Gold | `#F5A623` | Accent, buttons, price |
| Teal | `#1AC8A4` | Success, selected, live |
| White | `#FFFFFF` | Cards, text on dark |
| Off White | `#F5F7FA` | Page background |
| Muted | `#6B7A8D` | Secondary text |

---

## 📲 App Flow

```
Home → Register → Login → Journey Planner
     → Bus Results → Seat Selection
     → Payment → Payment Success → Live Tracking
```
