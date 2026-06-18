import { useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Dimensions,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BookingStore } from '../context/BookingStore';

const { width } = Dimensions.get('window');

const C = {
  navy:     '#0B1F3A',
  gold:     '#F5A623',
  teal:     '#1AC8A4',
  white:    '#FFFFFF',
  offWhite: '#F5F7FA',
  muted:    '#6B7A8D',
  border:   '#E2E8F0',
  green:    '#22C55E',
  error:    '#E53E3E',
};

// ── Dynamic stops based on selected route ────────────────────────────────────
function getStopsForRoute(from: string, to: string) {
  const routes: Record<string, { id: number; name: string; time: string; dist: number; done: boolean; current?: boolean }[]> = {
    'Colombo Fort-Kandy': [
      { id: 0, name: 'Colombo Fort', time: '06:00 AM', dist: 0,   done: true  },
      { id: 1, name: 'Kadawatha',    time: '06:35 AM', dist: 18,  done: true  },
      { id: 2, name: 'Ambepussa',    time: '07:10 AM', dist: 53,  done: false, current: true },
      { id: 3, name: 'Kegalle',      time: '07:40 AM', dist: 77,  done: false },
      { id: 4, name: 'Mawanella',    time: '08:00 AM', dist: 94,  done: false },
      { id: 5, name: 'Kandy',        time: '08:30 AM', dist: 116, done: false },
    ],
    'Colombo Fort-Galle': [
      { id: 0, name: 'Colombo Fort', time: '07:00 AM', dist: 0,   done: true  },
      { id: 1, name: 'Moratuwa',     time: '07:30 AM', dist: 20,  done: true  },
      { id: 2, name: 'Panadura',     time: '07:50 AM', dist: 35,  done: false, current: true },
      { id: 3, name: 'Kalutara',     time: '08:15 AM', dist: 55,  done: false },
      { id: 4, name: 'Hikkaduwa',    time: '08:50 AM', dist: 98,  done: false },
      { id: 5, name: 'Galle',        time: '09:10 AM', dist: 119, done: false },
    ],
    'Colombo Fort-Jaffna': [
      { id: 0, name: 'Colombo Fort', time: '06:00 AM', dist: 0,   done: true  },
      { id: 1, name: 'Kurunegala',   time: '07:30 AM', dist: 95,  done: true  },
      { id: 2, name: 'Dambulla',     time: '08:30 AM', dist: 148, done: false, current: true },
      { id: 3, name: 'Vavuniya',     time: '10:00 AM', dist: 250, done: false },
      { id: 4, name: 'Kilinochchi',  time: '11:00 AM', dist: 320, done: false },
      { id: 5, name: 'Jaffna',       time: '12:00 PM', dist: 396, done: false },
    ],
    'Colombo Fort-Matara': [
      { id: 0, name: 'Colombo Fort', time: '07:00 AM', dist: 0,   done: true  },
      { id: 1, name: 'Aluthgama',    time: '08:00 AM', dist: 62,  done: true  },
      { id: 2, name: 'Hikkaduwa',    time: '08:30 AM', dist: 98,  done: false, current: true },
      { id: 3, name: 'Galle',        time: '09:00 AM', dist: 119, done: false },
      { id: 4, name: 'Weligama',     time: '09:30 AM', dist: 143, done: false },
      { id: 5, name: 'Matara',       time: '10:00 AM', dist: 160, done: false },
    ],
    'Kandy-Badulla': [
      { id: 0, name: 'Kandy',        time: '07:00 AM', dist: 0,   done: true  },
      { id: 1, name: 'Peradeniya',   time: '07:20 AM', dist: 8,   done: true  },
      { id: 2, name: 'Gampola',      time: '07:45 AM', dist: 22,  done: false, current: true },
      { id: 3, name: 'Nuwara Eliya', time: '08:45 AM', dist: 77,  done: false },
      { id: 4, name: 'Haputale',     time: '09:30 AM', dist: 118, done: false },
      { id: 5, name: 'Badulla',      time: '10:00 AM', dist: 155, done: false },
    ],
    'Jaffna-Anuradhapura': [
      { id: 0, name: 'Jaffna',        time: '06:00 AM', dist: 0,   done: true  },
      { id: 1, name: 'Kilinochchi',   time: '06:50 AM', dist: 68,  done: true  },
      { id: 2, name: 'Vavuniya',      time: '07:40 AM', dist: 148, done: false, current: true },
      { id: 3, name: 'Medawachchiya', time: '08:10 AM', dist: 185, done: false },
      { id: 4, name: 'Anuradhapura',  time: '08:30 AM', dist: 212, done: false },
    ],
    'Kurunegala-Anuradhapura': [
      { id: 0, name: 'Kurunegala',    time: '07:00 AM', dist: 0,   done: true  },
      { id: 1, name: 'Ibbagamuwa',    time: '07:30 AM', dist: 28,  done: true  },
      { id: 2, name: 'Dambulla',      time: '08:00 AM', dist: 55,  done: false, current: true },
      { id: 3, name: 'Kekirawa',      time: '08:30 AM', dist: 88,  done: false },
      { id: 4, name: 'Anuradhapura',  time: '09:00 AM', dist: 118, done: false },
    ],
  };

  const key = `${from}-${to}`;
  const reverseKey = `${to}-${from}`;

  if (routes[key]) return routes[key];
  if (routes[reverseKey]) return routes[reverseKey].map(s => ({ ...s, done: false, current: s.id === 0 }));

  // Default: generate stops from from → to
  return [
    { id: 0, name: from,   time: BookingStore.departs || '06:00 AM', dist: 0,   done: true  },
    { id: 1, name: '...',  time: '—',                                 dist: 30,  done: false, current: true },
    { id: 2, name: to,     time: BookingStore.arrives || '09:00 AM',  dist: 100, done: false },
  ];
}

const BUS_PATH = [
  { x: 0.10, y: 0.78 },
  { x: 0.22, y: 0.68 },
  { x: 0.35, y: 0.58 },
  { x: 0.48, y: 0.50 },
  { x: 0.60, y: 0.42 },
  { x: 0.72, y: 0.35 },
  { x: 0.88, y: 0.25 },
];

const MAP_H = 280;

export default function LiveTrackingScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  // ✅ Dynamic stops from BookingStore
  const STOPS = getStopsForRoute(BookingStore.from || 'Colombo Fort', BookingStore.to || 'Kandy');

  const [busPos,     setBusPos]     = useState(Math.min(2, BUS_PATH.length - 1));
  const [lastUpdate, setLastUpdate] = useState('Just now');
  const [eta,        setEta]        = useState('1h 20m');
  const [speed,      setSpeed]      = useState(67);
  const [expanded,   setExpanded]   = useState(false);

  const pulseAnim  = useRef(new Animated.Value(1)).current;
  const pingAnim   = useRef(new Animated.Value(0)).current;
  const counterRef = useRef(0);

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.3, duration: 600, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1.0, duration: 600, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  function triggerPing() {
    pingAnim.setValue(0);
    Animated.timing(pingAnim, { toValue: 1, duration: 800, useNativeDriver: true }).start();
  }

  useEffect(() => {
    const interval = setInterval(() => {
      counterRef.current += 1;
      const seconds = counterRef.current * 5;
      if (seconds % 30 === 0) {
        setBusPos(p => Math.min(p + 1, BUS_PATH.length - 1));
        setSpeed(Math.floor(55 + Math.random() * 30));
        setLastUpdate('Just now');
        setEta(prev => {
          const parts = prev.replace('h ', ':').replace('m', '').split(':').map(Number);
          const total = Math.max(0, (parts[0] || 0) * 60 + (parts[1] || 0) - 2);
          return `${Math.floor(total / 60)}h ${total % 60}m`;
        });
        triggerPing();
      } else {
        setLastUpdate(`${seconds % 30}s ago`);
      }
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const pos  = BUS_PATH[busPos];
  const busX = pos.x * (width - 32);
  const busY = pos.y * MAP_H;

  const pingScale   = pingAnim.interpolate({ inputRange: [0, 1], outputRange: [1, 3] });
  const pingOpacity = pingAnim.interpolate({ inputRange: [0, 0.5, 1], outputRange: [0.8, 0.4, 0] });

  const currentStop = STOPS.find(s => s.current) || STOPS[1];
  const nextStop    = STOPS.find(s => !s.done && !s.current) || STOPS[STOPS.length - 1];

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={C.navy} translucent />

      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <View style={styles.headerTop}>
          <TouchableOpacity onPress={() => router.push('/payment-success' as any)}>
            <Text style={styles.backText}>← Home</Text>
          </TouchableOpacity>
          <View style={styles.headerLogo}>
            <View style={styles.logoBadge}><Text>🚌</Text></View>
            <Text style={styles.logoText}>Bus<Text style={{ color: C.gold }}>Track LK</Text></Text>
          </View>
          <View style={styles.livePill}>
            <View style={styles.liveDot} />
            <Text style={styles.liveText}>LIVE</Text>
          </View>
        </View>
        <Text style={styles.headerTitle}>Live Tracking</Text>
        {/* ✅ Dynamic bus + route from BookingStore */}
        <Text style={styles.headerSub}>
          {BookingStore.busName || 'Luxury Lanka Express'} · #{BookingStore.busNo || 'NB-1042'} · {BookingStore.from || 'Colombo Fort'} → {BookingStore.to || 'Kandy'}
        </Text>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>

        {/* Map */}
        <View style={styles.mapCard}>
          <View style={styles.mapContainer}>
            <View style={styles.roadPath}>
              {BUS_PATH.slice(0, -1).map((p, i) => {
                const next = BUS_PATH[i + 1];
                return (
                  <View key={i} style={[styles.roadSegment, {
                    left: p.x * (width - 32) - 2,
                    top:  p.y * MAP_H - 2,
                    width: Math.sqrt(
                      Math.pow((next.x - p.x) * (width - 32), 2) +
                      Math.pow((next.y - p.y) * MAP_H, 2)
                    ),
                    transform: [{
                      rotate: `${Math.atan2(
                        (next.y - p.y) * MAP_H,
                        (next.x - p.x) * (width - 32)
                      ) * 180 / Math.PI}deg`
                    }],
                    backgroundColor: i < busPos ? C.teal : C.border,
                  }]} />
                );
              })}
            </View>

            {/* ✅ Dynamic stop markers from route */}
            {STOPS.map((stop, i) => {
              const pathIdx = Math.min(Math.floor(i * (BUS_PATH.length - 1) / Math.max(STOPS.length - 1, 1)), BUS_PATH.length - 1);
              const px = BUS_PATH[pathIdx].x * (width - 32);
              const py = BUS_PATH[pathIdx].y * MAP_H;
              return (
                <View key={stop.id} style={[styles.stopMarker, { left: px - 8, top: py - 8 }]}>
                  <View style={[
                    styles.stopDot,
                    stop.done    && styles.stopDotDone,
                    stop.current && styles.stopDotCurrent,
                  ]} />
                  {(i === 0 || i === STOPS.length - 1 || stop.current) && (
                    <View style={[styles.stopLabel, { left: i === 0 ? 0 : -30 }]}>
                      <Text style={styles.stopLabelText}>{stop.name.split(' ')[0]}</Text>
                    </View>
                  )}
                </View>
              );
            })}

            {/* Bus marker */}
            <View style={[styles.busMarkerWrap, { left: busX - 20, top: busY - 20 }]}>
              <Animated.View style={[styles.busPing, { transform: [{ scale: pingScale }], opacity: pingOpacity }]} />
              <Animated.View style={[styles.busMarker, { transform: [{ scale: pulseAnim }] }]}>
                <Text style={styles.busMarkerText}>🚌</Text>
              </Animated.View>
            </View>

            <View style={styles.mapOverlay}>
              <Text style={styles.mapOverlayText}>Updated {lastUpdate}</Text>
            </View>
          </View>

          <View style={styles.mapFooter}>
            <View style={styles.mapLegendRow}>
              <View style={styles.mapLegendItem}>
                <View style={[styles.mapLegendDot, { backgroundColor: C.teal }]} />
                <Text style={styles.mapLegendText}>Completed</Text>
              </View>
              <View style={styles.mapLegendItem}>
                <View style={[styles.mapLegendDot, { backgroundColor: C.border }]} />
                <Text style={styles.mapLegendText}>Remaining</Text>
              </View>
              <View style={styles.mapLegendItem}>
                <Text style={styles.mapLegendText}>🚌 Your bus</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Stats */}
        <View style={styles.statsRow}>
          {[
            { icon: '⏱️', label: 'ETA',   value: eta,                               color: C.gold },
            { icon: '⚡', label: 'Speed', value: `${speed} km/h`,                   color: C.teal },
            { icon: '📍', label: 'At',    value: currentStop.name.split(' ')[0],     color: C.navy },
            { icon: '🏁', label: 'Next',  value: nextStop.name.split(' ')[0],        color: C.muted },
          ].map((s, i) => (
            <View key={i} style={styles.statCard}>
              <Text style={styles.statIcon}>{s.icon}</Text>
              <Text style={[styles.statValue, { color: s.color }]}>{s.value}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </View>
          ))}
        </View>

        {/* Bus Info — ✅ dynamic from BookingStore */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>🚌  Bus Details</Text>
          <View style={styles.busInfoGrid}>
            {[
              { label: 'Operator',   value: BookingStore.busName  || 'Luxury Lanka Express' },
              { label: 'Bus No',     value: `#${BookingStore.busNo || 'NB-1042'}` },
              { label: 'Type',       value: BookingStore.busType  || 'Luxury'  },
              { label: 'Your Seat',  value: BookingStore.seats.join(', ') || '—' },
              { label: 'Departs',    value: BookingStore.departs  || '06:00 AM' },
              { label: 'Arrives',    value: BookingStore.arrives  || '08:30 AM' },
            ].map((r, i) => (
              <View key={i} style={styles.busInfoItem}>
                <Text style={styles.busInfoLabel}>{r.label}</Text>
                <Text style={styles.busInfoValue}>{r.value}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Route Progress — ✅ dynamic stops */}
        <View style={styles.card}>
          <TouchableOpacity style={styles.routeHeader}
            onPress={() => setExpanded(e => !e)} activeOpacity={0.8}>
            <Text style={styles.cardTitle}>📍  Route Progress</Text>
            <Text style={styles.expandIcon}>{expanded ? '▲' : '▼'}</Text>
          </TouchableOpacity>

          {(expanded ? STOPS : STOPS.slice(0, 4)).map((stop, i) => (
            <View key={stop.id} style={styles.routeStop}>
              <View style={styles.routeStopLeft}>
                <View style={[
                  styles.routeStopDot,
                  stop.done    && styles.routeStopDotDone,
                  stop.current && styles.routeStopDotCurrent,
                ]} />
                {i < STOPS.length - 1 && (
                  <View style={[styles.routeStopLine, stop.done && styles.routeStopLineDone]} />
                )}
              </View>
              <View style={styles.routeStopInfo}>
                <Text style={[
                  styles.routeStopName,
                  stop.current ? { color: C.teal, fontWeight: '700' } : {},
                  stop.done    ? { color: C.muted } : {},
                ]}>
                  {stop.name}{stop.current ? '  ← Bus is here' : ''}
                </Text>
                <Text style={styles.routeStopTime}>{stop.time} · {stop.dist} km</Text>
              </View>
              {stop.done && <Text style={styles.routeStopDone}>✓</Text>}
            </View>
          ))}

          {!expanded && STOPS.length > 4 && (
            <TouchableOpacity onPress={() => setExpanded(true)} style={styles.showMoreBtn}>
              <Text style={styles.showMoreText}>Show all stops ▼</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Alert */}
        <View style={styles.alertCard}>
          <Text style={styles.alertIcon}>🔔</Text>
          <View style={styles.alertText}>
            <Text style={styles.alertTitle}>Notifications are ON</Text>
            <Text style={styles.alertDesc}>
              You'll be alerted when bus is 10 min away from {BookingStore.to || 'Kandy'}.
            </Text>
          </View>
        </View>

        {/* Actions */}
        <View style={styles.actionsRow}>
          <TouchableOpacity style={styles.btnCall} activeOpacity={0.8}>
            <Text style={styles.btnCallText}>📞  Call Driver</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.btnTicket}
            onPress={() => router.push('/payment-success' as any)} activeOpacity={0.8}>
            <Text style={styles.btnTicketText}>🎫  My Ticket</Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: insets.bottom + 20 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root:          { flex: 1, backgroundColor: C.offWhite },
  scroll:        { flex: 1 },
  scrollContent: { paddingHorizontal: 16, paddingTop: 16, paddingBottom: 20 },
  header:        { backgroundColor: C.navy, paddingHorizontal: 20, paddingBottom: 16 },
  headerTop:     { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 },
  backText:      { color: C.white, fontSize: 14, fontWeight: '600' },
  headerLogo:    { flexDirection: 'row', alignItems: 'center', gap: 8 },
  logoBadge:     { width: 28, height: 28, backgroundColor: C.gold, borderRadius: 7, alignItems: 'center', justifyContent: 'center' },
  logoText:      { fontSize: 16, fontWeight: '700', color: C.white },
  livePill:      { flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: 'rgba(34,197,94,0.2)', borderRadius: 100, paddingHorizontal: 10, paddingVertical: 4, borderWidth: 1, borderColor: 'rgba(34,197,94,0.4)' },
  liveDot:       { width: 6, height: 6, borderRadius: 3, backgroundColor: C.green },
  liveText:      { fontSize: 11, color: C.green, fontWeight: '700', letterSpacing: 1 },
  headerTitle:   { fontSize: 24, fontWeight: '700', color: C.white, marginBottom: 4 },
  headerSub:     { fontSize: 13, color: 'rgba(255,255,255,0.6)' },
  mapCard:       { backgroundColor: C.white, borderRadius: 18, marginBottom: 14, overflow: 'hidden', elevation: 3, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 8 },
  mapContainer:  { height: MAP_H, backgroundColor: '#E8F4F8', position: 'relative', overflow: 'hidden' },
  roadPath:      { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
  roadSegment:   { position: 'absolute', height: 4, borderRadius: 2, transformOrigin: 'left center' },
  stopMarker:    { position: 'absolute', width: 16, height: 16 },
  stopDot:       { width: 12, height: 12, borderRadius: 6, backgroundColor: C.border, borderWidth: 2, borderColor: C.white },
  stopDotDone:   { backgroundColor: C.teal },
  stopDotCurrent:{ backgroundColor: C.gold, width: 16, height: 16, borderRadius: 8 },
  stopLabel:     { position: 'absolute', top: 16, backgroundColor: 'rgba(255,255,255,0.9)', borderRadius: 4, paddingHorizontal: 4, paddingVertical: 1 },
  stopLabelText: { fontSize: 9, color: C.navy, fontWeight: '600' },
  busMarkerWrap: { position: 'absolute', width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  busPing:       { position: 'absolute', width: 40, height: 40, borderRadius: 20, backgroundColor: C.teal },
  busMarker:     { width: 36, height: 36, borderRadius: 18, backgroundColor: C.navy, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: C.gold },
  busMarkerText: { fontSize: 18 },
  mapOverlay:    { position: 'absolute', bottom: 8, right: 8, backgroundColor: 'rgba(11,31,58,0.75)', borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4 },
  mapOverlayText:{ fontSize: 11, color: C.white },
  mapFooter:     { padding: 12, borderTopWidth: 1, borderTopColor: C.border },
  mapLegendRow:  { flexDirection: 'row', gap: 20, justifyContent: 'center' },
  mapLegendItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  mapLegendDot:  { width: 10, height: 10, borderRadius: 5 },
  mapLegendText: { fontSize: 12, color: C.muted },
  statsRow:      { flexDirection: 'row', gap: 10, marginBottom: 14 },
  statCard:      { flex: 1, backgroundColor: C.white, borderRadius: 14, padding: 12, alignItems: 'center', elevation: 1, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.04, shadowRadius: 4 },
  statIcon:      { fontSize: 18, marginBottom: 4 },
  statValue:     { fontSize: 13, fontWeight: '700', marginBottom: 2 },
  statLabel:     { fontSize: 10, color: C.muted },
  card:          { backgroundColor: C.white, borderRadius: 18, padding: 18, marginBottom: 14, elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 8 },
  cardTitle:     { fontSize: 14, fontWeight: '700', color: C.navy, marginBottom: 14 },
  busInfoGrid:   { flexDirection: 'row', flexWrap: 'wrap' },
  busInfoItem:   { width: '50%', paddingVertical: 8, paddingRight: 8 },
  busInfoLabel:  { fontSize: 11, color: C.muted, marginBottom: 2, textTransform: 'uppercase', letterSpacing: 0.4 },
  busInfoValue:  { fontSize: 13, fontWeight: '600', color: C.navy },
  routeHeader:   { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  expandIcon:    { fontSize: 12, color: C.muted },
  routeStop:     { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 0 },
  routeStopLeft: { width: 24, alignItems: 'center' },
  routeStopDot:  { width: 12, height: 12, borderRadius: 6, backgroundColor: C.border, borderWidth: 2, borderColor: C.white, marginTop: 4 },
  routeStopDotDone:   { backgroundColor: C.teal },
  routeStopDotCurrent:{ backgroundColor: C.gold, width: 14, height: 14, borderRadius: 7 },
  routeStopLine:      { width: 2, height: 36, backgroundColor: C.border, marginTop: 2 },
  routeStopLineDone:  { backgroundColor: C.teal },
  routeStopInfo: { flex: 1, paddingBottom: 20, paddingLeft: 10 },
  routeStopName: { fontSize: 13, fontWeight: '500', color: C.navy },
  routeStopTime: { fontSize: 11, color: C.muted, marginTop: 2 },
  routeStopDone: { fontSize: 14, color: C.teal, marginTop: 2 },
  showMoreBtn:   { alignItems: 'center', paddingTop: 4 },
  showMoreText:  { fontSize: 13, color: C.teal, fontWeight: '600' },
  alertCard:     { backgroundColor: 'rgba(26,200,164,0.08)', borderRadius: 14, padding: 16, flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 14, borderWidth: 1, borderColor: 'rgba(26,200,164,0.2)' },
  alertIcon:     { fontSize: 24 },
  alertText:     { flex: 1 },
  alertTitle:    { fontSize: 13, fontWeight: '700', color: C.navy, marginBottom: 2 },
  alertDesc:     { fontSize: 12, color: C.muted, lineHeight: 18 },
  actionsRow:    { flexDirection: 'row', gap: 12 },
  btnCall:       { flex: 1, backgroundColor: C.white, borderRadius: 14, paddingVertical: 14, alignItems: 'center', borderWidth: 1.5, borderColor: C.border },
  btnCallText:   { fontSize: 14, fontWeight: '600', color: C.navy },
  btnTicket:     { flex: 1, backgroundColor: C.gold, borderRadius: 14, paddingVertical: 14, alignItems: 'center' },
  btnTicketText: { fontSize: 14, fontWeight: '700', color: C.navy },
});