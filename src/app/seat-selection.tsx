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
 
type SeatStatus = 'A' | 'B' | 'S';
 
const INITIAL_SEATS: { id: string; status: SeatStatus }[][] = [
  [{ id: '1A', status: 'B' }, { id: '1B', status: 'A' }, { id: '1C', status: 'A' }, { id: '1D', status: 'B' }],
  [{ id: '2A', status: 'A' }, { id: '2B', status: 'A' }, { id: '2C', status: 'B' }, { id: '2D', status: 'A' }],
  [{ id: '3A', status: 'B' }, { id: '3B', status: 'B' }, { id: '3C', status: 'A' }, { id: '3D', status: 'A' }],
  [{ id: '4A', status: 'A' }, { id: '4B', status: 'A' }, { id: '4C', status: 'A' }, { id: '4D', status: 'B' }],
  [{ id: '5A', status: 'B' }, { id: '5B', status: 'A' }, { id: '5C', status: 'B' }, { id: '5D', status: 'A' }],
  [{ id: '6A', status: 'A' }, { id: '6B', status: 'A' }, { id: '6C', status: 'A' }, { id: '6D', status: 'A' }],
  [{ id: '7A', status: 'A' }, { id: '7B', status: 'B' }, { id: '7C', status: 'A' }, { id: '7D', status: 'B' }],
  [{ id: '8A', status: 'A' }, { id: '8B', status: 'A' }, { id: '8C', status: 'B' }, { id: '8D', status: 'A' }],
  [{ id: '9A', status: 'B' }, { id: '9B', status: 'A' }, { id: '9C', status: 'A' }, { id: '9D', status: 'A' }],
];
 
export default function SeatSelectionScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
 
  // ✅ Use real price from BookingStore
  const PRICE_PER_SEAT = BookingStore.pricePerSeat || 850;
 
  const [seats,    setSeats]    = useState(INITIAL_SEATS);
  const [selected, setSelected] = useState<string[]>([]);
 
  function toggleSeat(rowIdx: number, colIdx: number) {
    const seat = seats[rowIdx][colIdx];
    if (seat.status === 'B') return;
    const isSelected = selected.includes(seat.id);
    if (isSelected) {
      setSelected(prev => prev.filter(id => id !== seat.id));
      setSeats(prev => prev.map((row, ri) =>
        row.map((s, ci) => ri === rowIdx && ci === colIdx ? { ...s, status: 'A' as SeatStatus } : s)
      ));
    } else {
      if (selected.length >= 5) { alert('You can select up to 5 seats only.'); return; }
      setSelected(prev => [...prev, seat.id]);
      setSeats(prev => prev.map((row, ri) =>
        row.map((s, ci) => ri === rowIdx && ci === colIdx ? { ...s, status: 'S' as SeatStatus } : s)
      ));
    }
  }
 
  function seatColor(status: SeatStatus) {
    if (status === 'B') return C.error;
    if (status === 'S') return C.teal;
    return C.offWhite;
  }
  function seatBorder(status: SeatStatus) {
    if (status === 'B') return C.error;
    if (status === 'S') return C.teal;
    return C.border;
  }
  function seatTextColor(status: SeatStatus) {
    if (status === 'B') return C.white;
    if (status === 'S') return C.white;
    return C.muted;
  }
 
  const ticketFare = selected.length * PRICE_PER_SEAT;
  const grandTotal = ticketFare + BookingStore.serviceFee;
 
  function handleConfirm() {
    if (selected.length === 0) { alert('Please select at least one seat.'); return; }
    // ✅ Save seat + price info to BookingStore
    BookingStore.seats      = selected;
    BookingStore.ticketFare = ticketFare;
    BookingStore.grandTotal = grandTotal;
    router.push('/payment' as any);
  }
 
  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={C.navy} translucent />
 
      <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <View style={styles.headerTop}>
          <TouchableOpacity onPress={() => router.push('/bus-results' as any)}>
            <Text style={styles.backText}>← Home</Text>
          </TouchableOpacity>
          <View style={styles.headerLogo}>
            <View style={styles.logoBadge}><Text>🚌</Text></View>
            <Text style={styles.logoText}>Bus<Text style={{ color: C.gold }}>Track LK</Text></Text>
          </View>
          <View style={{ width: 70 }} />
        </View>
        <Text style={styles.headerTitle}>Select Your Seat</Text>
        <Text style={styles.headerSub}>
          {BookingStore.busName} · #{BookingStore.busNo} · {BookingStore.from} → {BookingStore.to}
        </Text>
        <View style={styles.priceTag}>
          <Text style={styles.priceTagText}>Rs. {PRICE_PER_SEAT} per seat</Text>
        </View>
      </View>
 
      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
 
        <View style={styles.legend}>
          {[
            { color: C.offWhite, border: C.border, label: 'Available' },
            { color: C.teal,     border: C.teal,   label: 'Selected'  },
            { color: C.error,    border: C.error,   label: 'Booked'    },
          ].map((l, i) => (
            <View key={i} style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: l.color, borderColor: l.border }]} />
              <Text style={styles.legendText}>{l.label}</Text>
            </View>
          ))}
        </View>
 
        <View style={styles.busWrap}>
          <View style={styles.busFront}>
            <View style={styles.busWindshield} />
            <Text style={styles.busFrontText}>🚌 Front</Text>
          </View>
          <View style={styles.seatGrid}>
            <View style={styles.seatHeaderRow}>
              <View style={styles.seatHeaderLeft}>
                <Text style={styles.seatHeaderText}>A</Text>
                <Text style={styles.seatHeaderText}>B</Text>
              </View>
              <View style={styles.aisle} />
              <View style={styles.seatHeaderRight}>
                <Text style={styles.seatHeaderText}>C</Text>
                <Text style={styles.seatHeaderText}>D</Text>
              </View>
            </View>
 
            {seats.map((row, rowIdx) => (
              <View key={rowIdx} style={styles.seatRow}>
                <View style={styles.seatPair}>
                  {row.slice(0, 2).map((seat, colIdx) => (
                    <TouchableOpacity key={seat.id}
                      style={[styles.seat, { backgroundColor: seatColor(seat.status), borderColor: seatBorder(seat.status) }, seat.status === 'B' && styles.seatBooked]}
                      onPress={() => toggleSeat(rowIdx, colIdx)}
                      disabled={seat.status === 'B'} activeOpacity={0.75}>
                      <Text style={[styles.seatText, { color: seatTextColor(seat.status) }]}>{seat.id}</Text>
                      {seat.status === 'S' && <Text style={styles.seatCheck}>✓</Text>}
                    </TouchableOpacity>
                  ))}
                </View>
                <View style={styles.aisle}>
                  <Text style={styles.rowNum}>{rowIdx + 1}</Text>
                </View>
                <View style={styles.seatPair}>
                  {row.slice(2, 4).map((seat, colIdx) => (
                    <TouchableOpacity key={seat.id}
                      style={[styles.seat, { backgroundColor: seatColor(seat.status), borderColor: seatBorder(seat.status) }, seat.status === 'B' && styles.seatBooked]}
                      onPress={() => toggleSeat(rowIdx, colIdx + 2)}
                      disabled={seat.status === 'B'} activeOpacity={0.75}>
                      <Text style={[styles.seatText, { color: seatTextColor(seat.status) }]}>{seat.id}</Text>
                      {seat.status === 'S' && <Text style={styles.seatCheck}>✓</Text>}
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            ))}
 
            <View style={styles.busBack}>
              <Text style={styles.busBackText}>Rear</Text>
            </View>
          </View>
        </View>
 
        {selected.length > 0 && (
          <View style={styles.selectedCard}>
            <Text style={styles.selectedTitle}>Selected Seats</Text>
            <View style={styles.selectedChips}>
              {selected.map(id => (
                <View key={id} style={styles.selectedChip}>
                  <Text style={styles.selectedChipText}>💺 {id}</Text>
                </View>
              ))}
            </View>
            <View style={styles.selectedPriceRow}>
              <Text style={styles.selectedPriceLabel}>{selected.length} seat(s) × Rs. {PRICE_PER_SEAT}</Text>
              <Text style={styles.selectedPriceValue}>Rs. {ticketFare.toLocaleString()}</Text>
            </View>
          </View>
        )}
 
        <View style={{ height: 140 }} />
      </ScrollView>
 
      <View style={[styles.bookingBar, { paddingBottom: insets.bottom + 12 }]}>
        <View style={styles.bookingInfo}>
          <View>
            <Text style={styles.bookingSeats}>
              {selected.length} seat{selected.length !== 1 ? 's' : ''} selected
            </Text>
            <Text style={styles.bookingSeatsDetail}>
              {selected.length > 0 ? selected.join(', ') : 'No seats selected'}
            </Text>
          </View>
          <View style={styles.bookingPriceBlock}>
            <Text style={styles.bookingPriceLabel}>Total (incl. fee)</Text>
            <Text style={styles.bookingPrice}>Rs. {grandTotal.toLocaleString()}</Text>
          </View>
        </View>
        <TouchableOpacity
          style={[styles.btnConfirm, selected.length === 0 && styles.btnConfirmDisabled]}
          onPress={handleConfirm} disabled={selected.length === 0} activeOpacity={0.85}>
          <Text style={styles.btnConfirmText}>
            Confirm Seat{selected.length !== 1 ? 's' : ''} & Pay  →
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
 
const styles = StyleSheet.create({
  root:          { flex: 1, backgroundColor: C.offWhite },
  scroll:        { flex: 1 },
  scrollContent: { paddingHorizontal: 16, paddingTop: 16, paddingBottom: 20 },
  header:        { backgroundColor: C.navy, paddingHorizontal: 20, paddingBottom: 20 },
  headerTop:     { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 },
  backText:      { color: C.white, fontSize: 14, fontWeight: '600' },
  headerLogo:    { flexDirection: 'row', alignItems: 'center', gap: 8 },
  logoBadge:     { width: 28, height: 28, backgroundColor: C.gold, borderRadius: 7, alignItems: 'center', justifyContent: 'center' },
  logoText:      { fontSize: 16, fontWeight: '700', color: C.white },
  headerTitle:   { fontSize: 24, fontWeight: '700', color: C.white, marginBottom: 6 },
  headerSub:     { fontSize: 13, color: 'rgba(255,255,255,0.6)', lineHeight: 18, marginBottom: 10 },
  priceTag:      { alignSelf: 'flex-start', backgroundColor: 'rgba(245,166,35,0.2)', borderRadius: 8, paddingHorizontal: 12, paddingVertical: 4, borderWidth: 1, borderColor: 'rgba(245,166,35,0.4)' },
  priceTagText:  { color: C.gold, fontSize: 13, fontWeight: '700' },
  legend:        { flexDirection: 'row', justifyContent: 'center', gap: 24, marginBottom: 20, backgroundColor: C.white, borderRadius: 12, padding: 14, borderWidth: 1, borderColor: C.border },
  legendItem:    { flexDirection: 'row', alignItems: 'center', gap: 8 },
  legendDot:     { width: 20, height: 20, borderRadius: 5, borderWidth: 2 },
  legendText:    { fontSize: 12, color: C.navy, fontWeight: '500' },
  busWrap:       { backgroundColor: C.white, borderRadius: 18, padding: 16, marginBottom: 16, borderWidth: 1, borderColor: C.border, elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 6 },
  busFront:      { alignItems: 'center', marginBottom: 12, paddingVertical: 10, backgroundColor: C.navy, borderRadius: 12 },
  busWindshield: { width: 60, height: 20, backgroundColor: 'rgba(26,200,164,0.3)', borderRadius: 6, marginBottom: 4 },
  busFrontText:  { color: C.gold, fontSize: 13, fontWeight: '600' },
  seatGrid:      { paddingHorizontal: 8 },
  seatHeaderRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  seatHeaderLeft:{ flex: 1, flexDirection: 'row', justifyContent: 'space-around' },
  seatHeaderRight:{ flex: 1, flexDirection: 'row', justifyContent: 'space-around' },
  seatHeaderText:{ fontSize: 12, fontWeight: '700', color: C.muted, width: 44, textAlign: 'center' },
  seatRow:       { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  seatPair:      { flex: 1, flexDirection: 'row', gap: 6, justifyContent: 'space-around' },
  aisle:         { width: 36, alignItems: 'center' },
  rowNum:        { fontSize: 11, color: C.muted, fontWeight: '600' },
  seat:          { width: 44, height: 44, borderRadius: 10, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  seatBooked:    { opacity: 0.85 },
  seatText:      { fontSize: 10, fontWeight: '600' },
  seatCheck:     { fontSize: 10, color: C.white, fontWeight: '700' },
  busBack:       { alignItems: 'center', marginTop: 12, paddingVertical: 8, backgroundColor: C.offWhite, borderRadius: 8 },
  busBackText:   { fontSize: 12, color: C.muted, fontWeight: '500' },
  selectedCard:  { borderRadius: 14, padding: 16, marginBottom: 12, borderWidth: 1, borderColor: 'rgba(26,200,164,0.2)', backgroundColor: 'rgba(26,200,164,0.05)' as any },
  selectedTitle: { fontSize: 13, fontWeight: '700', color: C.navy, marginBottom: 10 },
  selectedChips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 12 },
  selectedChip:  { backgroundColor: C.teal, borderRadius: 8, paddingHorizontal: 12, paddingVertical: 6 },
  selectedChipText:{ fontSize: 12, color: C.white, fontWeight: '600' },
  selectedPriceRow:{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderTopWidth: 1, borderTopColor: 'rgba(26,200,164,0.2)', paddingTop: 10 },
  selectedPriceLabel:{ fontSize: 13, color: C.muted },
  selectedPriceValue:{ fontSize: 15, fontWeight: '700', color: C.navy },
  bookingBar:    { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: C.white, borderTopWidth: 1, borderTopColor: C.border, paddingHorizontal: 20, paddingTop: 14, elevation: 10, shadowColor: '#000', shadowOffset: { width: 0, height: -3 }, shadowOpacity: 0.08, shadowRadius: 8 },
  bookingInfo:   { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  bookingSeats:  { fontSize: 15, fontWeight: '700', color: C.navy },
  bookingSeatsDetail:{ fontSize: 12, color: C.muted, marginTop: 2 },
  bookingPriceBlock: { alignItems: 'flex-end' },
  bookingPriceLabel: { fontSize: 11, color: C.muted },
  bookingPrice:      { fontSize: 20, fontWeight: '700', color: C.navy },
  btnConfirm:        { backgroundColor: C.gold, borderRadius: 14, paddingVertical: 16, alignItems: 'center' },
  btnConfirmDisabled:{ backgroundColor: '#D4C5A0' },
  btnConfirmText:    { fontSize: 15, fontWeight: '700', color: C.navy },
});