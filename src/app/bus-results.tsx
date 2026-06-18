import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BookingStore } from '../context/BookingStore';
 
const C = {
  navy:     '#0B1F3A',
  gold:     '#F5A623',
  teal:     '#1AC8A4',
  white:    '#FFFFFF',
  offWhite: '#F5F7FA',
  muted:    '#6B7A8D',
  border:   '#E2E8F0',
  error:    '#E53E3E',
  green:    '#22C55E',
};
 
const BUSES = [
  {
    id: '1',
    operator:  'Luxury Lanka Express',
    busNo:     'NB-1042',
    type:      'Luxury',
    departs:   '06:00 AM',
    arrives:   '08:30 AM',
    duration:  '2h 30m',
    price:     850,
    seats:     12,
    totalSeats:36,
    amenities: ['❄️ AC', '🔌 USB', '💺 Recliner', '📶 WiFi'],
    rating:    4.8,
  },
  {
    id: '2',
    operator:  'Highway Star',
    busNo:     'WP-2210',
    type:      'Luxury',
    departs:   '07:30 AM',
    arrives:   '10:00 AM',
    duration:  '2h 30m',
    price:     800,
    seats:     24,
    totalSeats:36,
    amenities: ['❄️ AC', '🔌 USB', '💺 Recliner'],
    rating:    4.5,
  },
  {
    id: '3',
    operator:  'Sri Lanka Transport',
    busNo:     'CP-3301',
    type:      'Semi-Luxury',
    departs:   '06:30 AM',
    arrives:   '09:15 AM',
    duration:  '2h 45m',
    price:     550,
    seats:     30,
    totalSeats:48,
    amenities: ['❄️ AC', '💺 Standard'],
    rating:    4.2,
  },
  {
    id: '4',
    operator:  'Royal Travels',
    busNo:     'NW-4490',
    type:      'Luxury',
    departs:   '09:00 AM',
    arrives:   '11:30 AM',
    duration:  '2h 30m',
    price:     900,
    seats:     5,
    totalSeats:36,
    amenities: ['❄️ AC', '🔌 USB', '💺 Recliner', '📶 WiFi', '🍱 Snacks'],
    rating:    4.9,
  },
  {
    id: '5',
    operator:  'Kandy Express',
    busNo:     'SP-5512',
    type:      'Semi-Luxury',
    departs:   '08:00 AM',
    arrives:   '10:50 AM',
    duration:  '2h 50m',
    price:     500,
    seats:     38,
    totalSeats:48,
    amenities: ['❄️ AC', '💺 Standard'],
    rating:    4.0,
  },
];
 
type SortKey = 'price' | 'departs' | 'seats' | 'rating';
type FilterType = 'All' | 'Luxury' | 'Semi-Luxury';
 
function StarRating({ rating }: { rating: number }) {
  return (
    <View style={styles.starRow}>
      <Text style={styles.starIcon}>⭐</Text>
      <Text style={styles.starText}>{rating.toFixed(1)}</Text>
    </View>
  );
}
 
function SeatBar({ seats, total }: { seats: number; total: number }) {
  const pct   = seats / total;
  const color = pct > 0.4 ? C.green : pct > 0.15 ? C.gold : C.error;
  return (
    <View style={styles.seatBarWrap}>
      <View style={styles.seatBarTrack}>
        <View style={[styles.seatBarFill, { width: `${pct * 100}%` as any, backgroundColor: color }]} />
      </View>
    </View>
  );
}
 
function BusCard({ bus }: { bus: typeof BUSES[0] }) {
  const router     = useRouter();
  const seatsLow   = bus.seats <= 5;
  const seatsColor = bus.seats > 10 ? C.green : bus.seats > 5 ? C.gold : C.error;
 
  function handleSelect() {
    // ✅ Save selected bus details to global store
    BookingStore.busName      = bus.operator;
    BookingStore.busNo        = bus.busNo;
    BookingStore.busType      = bus.type;
    BookingStore.departs      = bus.departs;
    BookingStore.arrives      = bus.arrives;
    BookingStore.pricePerSeat = bus.price;
    // Reset previous seat selection
    BookingStore.seats        = [];
    BookingStore.ticketFare   = 0;
    BookingStore.grandTotal   = 0;
    router.push('/seat-selection' as any);
  }
 
  return (
    <View style={styles.busCard}>
      <View style={styles.cardTop}>
        <View style={styles.operatorInfo}>
          <Text style={styles.operatorName}>{bus.operator}</Text>
          <Text style={styles.busNo}>Bus #{bus.busNo}</Text>
        </View>
        <View style={[styles.typeBadge, bus.type === 'Luxury' ? styles.typeLuxury : styles.typeSemi]}>
          <Text style={[styles.typeBadgeText, bus.type === 'Luxury' ? styles.typeLuxuryText : styles.typeSemiText]}>
            {bus.type === 'Luxury' ? '⭐ Luxury' : '🚌 Semi-Luxury'}
          </Text>
        </View>
      </View>
 
      <View style={styles.timeRow}>
        <View style={styles.timeBlock}>
          <Text style={styles.timeMain}>{bus.departs}</Text>
          <Text style={styles.timeLabel}>Departs</Text>
        </View>
        <View style={styles.durationBlock}>
          <View style={styles.durationLine} />
          <Text style={styles.durationText}>{bus.duration}</Text>
          <View style={styles.durationLine} />
        </View>
        <View style={[styles.timeBlock, { alignItems: 'flex-end' }]}>
          <Text style={styles.timeMain}>{bus.arrives}</Text>
          <Text style={styles.timeLabel}>Arrives</Text>
        </View>
      </View>
 
      <View style={styles.amenitiesRow}>
        {bus.amenities.map((a, i) => (
          <View key={i} style={styles.amenityChip}>
            <Text style={styles.amenityText}>{a}</Text>
          </View>
        ))}
      </View>
 
      <View style={styles.cardDivider} />
 
      <View style={styles.cardBottom}>
        <View style={styles.seatsBlock}>
          <Text style={[styles.seatsNum, { color: seatsColor }]}>{bus.seats}</Text>
          <Text style={styles.seatsLabel}>seats left</Text>
          <SeatBar seats={bus.seats} total={bus.totalSeats} />
          {seatsLow && <Text style={styles.seatsLowText}>Almost full!</Text>}
        </View>
        <View style={styles.ratingBlock}>
          <StarRating rating={bus.rating} />
        </View>
        <View style={styles.priceBlock}>
          <Text style={styles.priceAmount}>Rs. {bus.price}</Text>
          <Text style={styles.perSeat}>per seat</Text>
          <TouchableOpacity style={styles.btnSelect} onPress={handleSelect} activeOpacity={0.85}>
            <Text style={styles.btnSelectText}>Select</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
 
export default function BusResultsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
 
  const [sortBy, setSortBy] = useState<SortKey>('departs');
  const [filter, setFilter] = useState<FilterType>(
    BookingStore.busType as FilterType || 'All'
  );
 
  const filtered = BUSES
  .filter(b => filter === 'All' || b.type === filter)
  .filter(b => BookingStore.busType === 'Luxury' 
    ? b.type === 'Luxury' 
    : BookingStore.busType === 'Semi-Luxury' 
    ? b.type === 'Semi-Luxury' 
    : true)
  .sort((a, b) => {
    if (sortBy === 'price')  return a.price - b.price;
    if (sortBy === 'seats')  return b.seats - a.seats;
    if (sortBy === 'rating') return b.rating - a.rating;
    return a.departs.localeCompare(b.departs);
  });
 
  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={C.navy} translucent />
 
      <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <View style={styles.headerTop}>
          <TouchableOpacity style={styles.backBtn} onPress={() => router.push('/journey-planner' as any)}>
            <Text style={styles.backText}>← Home</Text>
          </TouchableOpacity>
          <View style={styles.headerLogo}>
            <View style={styles.logoBadge}><Text>🚌</Text></View>
            <Text style={styles.logoText}>Bus<Text style={{ color: C.gold }}>Track LK</Text></Text>
          </View>
          <View style={{ width: 70 }} />
        </View>
        <View style={styles.routeSummary}>
          <Text style={styles.routeText}>{BookingStore.from}  →  {BookingStore.to}</Text>
          <Text style={styles.routeMeta}>{BookingStore.date} · {BookingStore.time} · {BookingStore.busType}</Text>
        </View>
        <View style={styles.resultCount}>
          <Text style={styles.resultCountText}>{filtered.length} buses found</Text>
        </View>
      </View>
 
      <View style={styles.controlBar}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterRow}>
          {(['All', 'Luxury', 'Semi-Luxury'] as FilterType[]).map(f => (
            <TouchableOpacity key={f}
              style={[styles.filterChip, filter === f && styles.filterChipActive]}
              onPress={() => setFilter(f)}>
              <Text style={[styles.filterChipText, filter === f && styles.filterChipTextActive]}>{f}</Text>
            </TouchableOpacity>
          ))}
          <View style={styles.filterSep} />
          {([['departs','⏰ Time'],['price','💰 Price'],['seats','💺 Seats'],['rating','⭐ Rating']] as [SortKey,string][]).map(([key,label]) => (
            <TouchableOpacity key={key}
              style={[styles.filterChip, sortBy === key && styles.sortChipActive]}
              onPress={() => setSortBy(key)}>
              <Text style={[styles.filterChipText, sortBy === key && styles.sortChipTextActive]}>{label}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
 
      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {filtered.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>🚌</Text>
            <Text style={styles.emptyTitle}>No buses found</Text>
            <Text style={styles.emptyText}>Try changing the filter or search for a different time.</Text>
          </View>
        ) : (
          filtered.map(bus => <BusCard key={bus.id} bus={bus} />)
        )}
        <View style={{ height: insets.bottom + 20 }} />
      </ScrollView>
    </View>
  );
}
 
const styles = StyleSheet.create({
  root:          { flex: 1, backgroundColor: C.offWhite },
  scroll:        { flex: 1 },
  scrollContent: { paddingHorizontal: 16, paddingTop: 12, paddingBottom: 20 },
  header:        { backgroundColor: C.navy, paddingHorizontal: 20, paddingBottom: 16 },
  headerTop:     { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 },
  backBtn:       { paddingVertical: 6 },
  backText:      { color: C.white, fontSize: 14, fontWeight: '600' },
  headerLogo:    { flexDirection: 'row', alignItems: 'center', gap: 8 },
  logoBadge:     { width: 28, height: 28, backgroundColor: C.gold, borderRadius: 7, alignItems: 'center', justifyContent: 'center' },
  logoText:      { fontSize: 16, fontWeight: '700', color: C.white },
  routeSummary:  { marginBottom: 8 },
  routeText:     { fontSize: 20, fontWeight: '700', color: C.white, marginBottom: 4 },
  routeMeta:     { fontSize: 13, color: 'rgba(255,255,255,0.6)' },
  resultCount:   { backgroundColor: 'rgba(245,166,35,0.15)', borderRadius: 8, paddingHorizontal: 12, paddingVertical: 6, alignSelf: 'flex-start', borderWidth: 1, borderColor: 'rgba(245,166,35,0.3)' },
  resultCountText:{ fontSize: 13, color: C.gold, fontWeight: '600' },
  controlBar:    { backgroundColor: C.white, borderBottomWidth: 1, borderBottomColor: C.border },
  filterRow:     { flexDirection: 'row', paddingHorizontal: 16, paddingVertical: 10, gap: 8, alignItems: 'center' },
  filterChip:    { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 100, borderWidth: 1.5, borderColor: C.border, backgroundColor: C.white },
  filterChipActive:    { backgroundColor: C.navy, borderColor: C.navy },
  filterChipText:      { fontSize: 12, fontWeight: '500', color: C.muted },
  filterChipTextActive:{ color: C.white, fontWeight: '600' },
  sortChipActive:      { backgroundColor: 'rgba(245,166,35,0.12)', borderColor: C.gold },
  sortChipTextActive:  { color: C.gold, fontWeight: '600' },
  filterSep:     { width: 1, height: 20, backgroundColor: C.border, marginHorizontal: 4 },
  busCard:       { backgroundColor: C.white, borderRadius: 18, padding: 18, marginBottom: 14, elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8 },
  cardTop:       { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 16 },
  operatorInfo:  { flex: 1 },
  operatorName:  { fontSize: 15, fontWeight: '700', color: C.navy, marginBottom: 3 },
  busNo:         { fontSize: 12, color: C.muted },
  typeBadge:     { borderRadius: 8, paddingHorizontal: 10, paddingVertical: 5 },
  typeLuxury:    { backgroundColor: 'rgba(245,166,35,0.12)' },
  typeSemi:      { backgroundColor: 'rgba(107,122,141,0.1)' },
  typeBadgeText: { fontSize: 12, fontWeight: '600' },
  typeLuxuryText:{ color: C.gold },
  typeSemiText:  { color: C.muted },
  timeRow:       { flexDirection: 'row', alignItems: 'center', marginBottom: 14 },
  timeBlock:     { flex: 1 },
  timeMain:      { fontSize: 20, fontWeight: '700', color: C.navy },
  timeLabel:     { fontSize: 11, color: C.muted, marginTop: 2 },
  durationBlock: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 6 },
  durationLine:  { flex: 1, height: 1.5, backgroundColor: C.border },
  durationText:  { fontSize: 11, color: C.muted, fontWeight: '500' },
  amenitiesRow:  { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: 14 },
  amenityChip:   { backgroundColor: C.offWhite, borderRadius: 6, paddingHorizontal: 8, paddingVertical: 4 },
  amenityText:   { fontSize: 11, color: C.navy },
  cardDivider:   { height: 1, backgroundColor: C.border, marginBottom: 14 },
  cardBottom:    { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between' },
  seatsBlock:    { flex: 1 },
  seatsNum:      { fontSize: 20, fontWeight: '700' },
  seatsLabel:    { fontSize: 11, color: C.muted, marginBottom: 6 },
  seatsLowText:  { fontSize: 11, color: C.error, fontWeight: '600', marginTop: 4 },
  seatBarWrap:   { marginTop: 2 },
  seatBarTrack:  { height: 4, backgroundColor: C.border, borderRadius: 2, width: 60, overflow: 'hidden' },
  seatBarFill:   { height: 4, borderRadius: 2 },
  ratingBlock:   { flex: 1, alignItems: 'center' },
  starRow:       { flexDirection: 'row', alignItems: 'center', gap: 4 },
  starIcon:      { fontSize: 14 },
  starText:      { fontSize: 14, fontWeight: '700', color: C.navy },
  priceBlock:    { flex: 1, alignItems: 'flex-end' },
  priceAmount:   { fontSize: 18, fontWeight: '700', color: C.navy },
  perSeat:       { fontSize: 11, color: C.muted, marginBottom: 8 },
  btnSelect:     { backgroundColor: C.gold, borderRadius: 10, paddingHorizontal: 20, paddingVertical: 10 },
  btnSelectText: { fontSize: 13, fontWeight: '700', color: C.navy },
  emptyState:    { alignItems: 'center', paddingTop: 80 },
  emptyEmoji:    { fontSize: 48, marginBottom: 16 },
  emptyTitle:    { fontSize: 18, fontWeight: '700', color: C.navy, marginBottom: 8 },
  emptyText:     { fontSize: 14, color: C.muted, textAlign: 'center' },
});