import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Modal,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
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
  inputBg:  '#F8FAFC',
};
 
const CITIES = [
  'Colombo Fort', 'Kandy', 'Galle', 'Jaffna', 'Matara',
  'Kurunegala', 'Anuradhapura', 'Trincomalee', 'Badulla',
  'Ratnapura', 'Negombo', 'Polonnaruwa', 'Batticaloa',
  'Hambantota', 'Nuwara Eliya',
];
 
const TIMES = [
  '05:00 AM','05:30 AM','06:00 AM','06:30 AM','07:00 AM','07:30 AM',
  '08:00 AM','08:30 AM','09:00 AM','09:30 AM','10:00 AM','10:30 AM',
  '11:00 AM','11:30 AM','12:00 PM','12:30 PM','01:00 PM','01:30 PM',
  '02:00 PM','02:30 PM','03:00 PM','03:30 PM','04:00 PM','04:30 PM',
  '05:00 PM','05:30 PM','06:00 PM','06:30 PM','07:00 PM','07:30 PM',
];
 
// ── Picker Modal ──────────────────────────────────────────────────────────────
function PickerModal({ visible, title, items, onSelect, onClose }: {
  visible: boolean; title: string; items: string[];
  onSelect: (val: string) => void; onClose: () => void;
}) {
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <TouchableOpacity style={styles.modalOverlay} activeOpacity={1} onPress={onClose}>
        <View style={styles.modalSheet}>
          <View style={styles.modalHandle} />
          <Text style={styles.modalTitle}>{title}</Text>
          <ScrollView showsVerticalScrollIndicator={false}>
            {items.map((item, i) => (
              <TouchableOpacity key={i} style={styles.modalItem} onPress={() => { onSelect(item); onClose(); }}>
                <Text style={styles.modalItemText}>{item}</Text>
              </TouchableOpacity>
            ))}
            <View style={{ height: 32 }} />
          </ScrollView>
        </View>
      </TouchableOpacity>
    </Modal>
  );
}
 
// ── Field Row ─────────────────────────────────────────────────────────────────
function FieldRow({ icon, label, value, placeholder, onPress }: {
  icon: string; label: string; value: string; placeholder: string; onPress: () => void;
}) {
  return (
    <TouchableOpacity style={styles.fieldRow} onPress={onPress} activeOpacity={0.75}>
      <View style={styles.fieldIconBox}>
        <Text style={styles.fieldIcon}>{icon}</Text>
      </View>
      <View style={styles.fieldTexts}>
        <Text style={styles.fieldLabel}>{label}</Text>
        <Text style={[styles.fieldValue, !value && styles.fieldPlaceholder]}>
          {value || placeholder}
        </Text>
      </View>
      <Text style={styles.fieldChevron}>›</Text>
    </TouchableOpacity>
  );
}
 
// ── Main Screen ───────────────────────────────────────────────────────────────
export default function JourneyPlannerScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
 
  const [from,     setFrom]     = useState('');
  const [to,       setTo]       = useState('');
  const [date,     setDate]     = useState('');
  const [time,     setTime]     = useState('');
  const [busType,  setBusType]  = useState<'Luxury' | 'Semi-Luxury' | ''>('');
 
  const [modal, setModal] = useState<'from' | 'to' | 'date' | 'time' | null>(null);
 
  // Generate next 30 days
  const DATES = Array.from({ length: 30 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    return d.toLocaleDateString('en-LK', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
  });
 
  function swapLocations() {
    const tmp = from;
    setFrom(to);
    setTo(tmp);
  }
 
  function handleSearch() {
  if (!from) { alert('Please select departure city.'); return; }
  if (!to)   { alert('Please select destination city.'); return; }
  if (from === to) { alert('Departure and destination cannot be the same.'); return; }
  if (!date) { alert('Please select travel date.'); return; }
  if (!time) { alert('Please select departure time.'); return; }
  if (!busType) { alert('Please select a bus type.'); return; }

  // ✅ Save journey details to BookingStore
  BookingStore.from    = from;
  BookingStore.to      = to;
  BookingStore.date    = date;
  BookingStore.time    = time;
  BookingStore.busType = busType;

  router.push('/bus-results' as any);
}
 
  const isReady = from && to && date && time && busType;
 
  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={C.navy} translucent />
 
      {/* ── Header ── */}
      <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <View style={styles.headerTop}>
          <TouchableOpacity style={styles.backBtn} onPress={() => router.push('/login' as any)}>
            <Text style={styles.backText}>← Home</Text>
          </TouchableOpacity>
          <View style={styles.headerLogo}>
            <View style={styles.logoBadge}><Text style={styles.logoBadgeText}>🚌</Text></View>
            <Text style={styles.logoText}>Bus<Text style={{ color: C.gold }}>Track LK</Text></Text>
          </View>
          <View style={{ width: 70 }} />
        </View>
        <Text style={styles.headerTitle}>Plan Your Journey</Text>
        <Text style={styles.headerSub}>Search available buses across Sri Lanka</Text>
      </View>
 
      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
 
        {/* ── Route Card ── */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>🗺️  Route Details</Text>
 
          <FieldRow icon="🟢" label="From" value={from} placeholder="Select departure city" onPress={() => setModal('from')} />
 
          {/* Swap button */}
          <View style={styles.swapRow}>
            <View style={styles.swapLine} />
            <TouchableOpacity style={styles.swapBtn} onPress={swapLocations}>
              <Text style={styles.swapIcon}>⇅</Text>
            </TouchableOpacity>
            <View style={styles.swapLine} />
          </View>
 
          <FieldRow icon="🔴" label="To" value={to} placeholder="Select destination city" onPress={() => setModal('to')} />
        </View>
 
        {/* ── Travel Details Card ── */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>📅  Travel Details</Text>
          <FieldRow icon="📆" label="Date" value={date} placeholder="Select travel date" onPress={() => setModal('date')} />
          <View style={styles.cardDivider} />
          <FieldRow icon="🕐" label="Time" value={time} placeholder="Select departure time" onPress={() => setModal('time')} />
        </View>
 
        {/* ── Bus Type Card ── */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>🚌  Bus Type</Text>
          <View style={styles.busTypeRow}>
            {(['Luxury', 'Semi-Luxury'] as const).map(type => (
              <TouchableOpacity
                key={type}
                style={[styles.busTypeBtn, busType === type && styles.busTypeBtnActive]}
                onPress={() => setBusType(type)}
                activeOpacity={0.8}
              >
                <Text style={styles.busTypeEmoji}>{type === 'Luxury' ? '⭐' : '🚌'}</Text>
                <Text style={[styles.busTypeName, busType === type && styles.busTypeNameActive]}>{type}</Text>
                <Text style={[styles.busTypeDesc, busType === type && styles.busTypeDescActive]}>
                  {type === 'Luxury' ? 'AC · Recliner seats' : 'AC · Standard seats'}
                </Text>
                {busType === type && (
                  <View style={styles.busTypeCheck}><Text style={styles.busTypeCheckText}>✓</Text></View>
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>
 
        {/* ── Summary strip ── */}
        {isReady && (
          <View style={styles.summaryStrip}>
            <Text style={styles.summaryText}>
              {from} → {to} · {date.split(',')[0]} · {time} · {busType}
            </Text>
          </View>
        )}
 
        {/* ── Search Button ── */}
        <TouchableOpacity
          style={[styles.btnSearch, !isReady && styles.btnSearchDisabled]}
          onPress={handleSearch}
          activeOpacity={0.85}
        >
          <Text style={styles.btnSearchText}>🔍  Search Available Buses</Text>
        </TouchableOpacity>
 
        {/* ── Popular Routes ── */}
        <View style={styles.popularSection}>
          <Text style={styles.popularTitle}>Popular Routes</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.popularScroll}>
            {[
              { from: 'Colombo Fort', to: 'Kandy',   time: '~2.5 hrs' },
              { from: 'Colombo Fort', to: 'Galle',   time: '~2 hrs'   },
              { from: 'Colombo Fort', to: 'Jaffna',  time: '~6 hrs'   },
              { from: 'Kandy',        to: 'Badulla', time: '~3 hrs'   },
              { from: 'Colombo Fort', to: 'Matara',  time: '~3 hrs'   },
            ].map((r, i) => (
              <TouchableOpacity key={i} style={styles.routeChip}
                onPress={() => { setFrom(r.from); setTo(r.to); }}
                activeOpacity={0.8}>
                <Text style={styles.routeChipRoute}>{r.from} → {r.to}</Text>
                <Text style={styles.routeChipTime}>{r.time}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
 
        <View style={{ height: insets.bottom + 20 }} />
      </ScrollView>
 
      {/* ── Modals ── */}
      <PickerModal visible={modal === 'from'} title="Select Departure City"
        items={CITIES.filter(c => c !== to)} onSelect={setFrom} onClose={() => setModal(null)} />
      <PickerModal visible={modal === 'to'} title="Select Destination City"
        items={CITIES.filter(c => c !== from)} onSelect={setTo} onClose={() => setModal(null)} />
      <PickerModal visible={modal === 'date'} title="Select Travel Date"
        items={DATES} onSelect={setDate} onClose={() => setModal(null)} />
      <PickerModal visible={modal === 'time'} title="Select Departure Time"
        items={TIMES} onSelect={setTime} onClose={() => setModal(null)} />
    </View>
  );
}
 
// ── Styles ────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  root:          { flex: 1, backgroundColor: C.offWhite },
  scroll:        { flex: 1 },
  scrollContent: { paddingHorizontal: 16, paddingTop: 20, paddingBottom: 40 },
 
  // HEADER
  header:      { backgroundColor: C.navy, paddingHorizontal: 20, paddingBottom: 24 },
  headerTop:   { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 },
  backBtn:     { paddingVertical: 6, paddingHorizontal: 2 },
  backText:    { color: C.white, fontSize: 14, fontWeight: '600' },
  headerLogo:  { flexDirection: 'row', alignItems: 'center', gap: 8 },
  logoBadge:   { width: 28, height: 28, backgroundColor: C.gold, borderRadius: 7, alignItems: 'center', justifyContent: 'center' },
  logoBadgeText:{ fontSize: 14 },
  logoText:    { fontSize: 16, fontWeight: '700', color: C.white },
  headerTitle: { fontSize: 26, fontWeight: '700', color: C.white, marginBottom: 6 },
  headerSub:   { fontSize: 14, color: 'rgba(255,255,255,0.6)' },
 
  // CARDS
  card:        { backgroundColor: C.white, borderRadius: 18, padding: 20, marginBottom: 14, elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 8 },
  cardTitle:   { fontSize: 14, fontWeight: '700', color: C.navy, marginBottom: 16 },
  cardDivider: { height: 1, backgroundColor: C.border, marginVertical: 4 },
 
  // FIELD ROW
  fieldRow:     { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, gap: 14 },
  fieldIconBox: { width: 36, height: 36, borderRadius: 18, backgroundColor: C.offWhite, alignItems: 'center', justifyContent: 'center' },
  fieldIcon:    { fontSize: 16 },
  fieldTexts:   { flex: 1 },
  fieldLabel:   { fontSize: 11, color: C.muted, fontWeight: '500', marginBottom: 3, textTransform: 'uppercase', letterSpacing: 0.5 },
  fieldValue:   { fontSize: 15, fontWeight: '600', color: C.navy },
  fieldPlaceholder: { color: C.muted, fontWeight: '400' },
  fieldChevron: { fontSize: 22, color: C.muted, fontWeight: '300' },
 
  // SWAP
  swapRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginVertical: 2 },
  swapLine:{ flex: 1, height: 1, backgroundColor: C.border },
  swapBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: C.navy, alignItems: 'center', justifyContent: 'center' },
  swapIcon:{ fontSize: 18, color: C.gold, fontWeight: '700' },
 
  // BUS TYPE
  busTypeRow:         { flexDirection: 'row', gap: 12, marginTop: 4 },
  busTypeBtn:         { flex: 1, borderRadius: 14, borderWidth: 2, borderColor: C.border, padding: 16, alignItems: 'center', backgroundColor: C.offWhite, position: 'relative' },
  busTypeBtnActive:   { borderColor: C.teal, backgroundColor: 'rgba(26,200,164,0.06)' },
  busTypeEmoji:       { fontSize: 28, marginBottom: 8 },
  busTypeName:        { fontSize: 14, fontWeight: '700', color: C.navy, marginBottom: 4 },
  busTypeNameActive:  { color: C.teal },
  busTypeDesc:        { fontSize: 11, color: C.muted, textAlign: 'center' },
  busTypeDescActive:  { color: C.teal },
  busTypeCheck:       { position: 'absolute', top: 8, right: 8, width: 20, height: 20, borderRadius: 10, backgroundColor: C.teal, alignItems: 'center', justifyContent: 'center' },
  busTypeCheckText:   { color: C.white, fontSize: 11, fontWeight: '700' },
 
  // SUMMARY
  summaryStrip: { backgroundColor: 'rgba(26,200,164,0.1)', borderRadius: 12, padding: 12, marginBottom: 14, borderWidth: 1, borderColor: 'rgba(26,200,164,0.2)' },
  summaryText:  { fontSize: 12, color: C.navy, fontWeight: '500', textAlign: 'center' },
 
  // SEARCH BUTTON
  btnSearch:         { backgroundColor: C.gold, borderRadius: 16, paddingVertical: 18, alignItems: 'center', marginBottom: 24, elevation: 3 },
  btnSearchDisabled: { backgroundColor: '#D4C5A0', elevation: 0 },
  btnSearchText:     { fontSize: 16, fontWeight: '700', color: C.navy },
 
  // POPULAR ROUTES
  popularSection: { marginBottom: 8 },
  popularTitle:   { fontSize: 15, fontWeight: '700', color: C.navy, marginBottom: 12 },
  popularScroll:  { gap: 10, paddingRight: 16 },
  routeChip:      { backgroundColor: C.white, borderRadius: 12, padding: 14, borderWidth: 1, borderColor: C.border, minWidth: 170, elevation: 1 },
  routeChipRoute: { fontSize: 13, fontWeight: '600', color: C.navy, marginBottom: 4 },
  routeChipTime:  { fontSize: 11, color: C.muted },
 
  // MODAL
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalSheet:   { backgroundColor: C.white, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 20, maxHeight: '75%' },
  modalHandle:  { width: 40, height: 4, backgroundColor: C.border, borderRadius: 2, alignSelf: 'center', marginBottom: 16 },
  modalTitle:   { fontSize: 17, fontWeight: '700', color: C.navy, marginBottom: 16 },
  modalItem:    { paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: C.border },
  modalItemText:{ fontSize: 15, color: C.navy },
});