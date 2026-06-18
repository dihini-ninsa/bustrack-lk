import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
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
  inputBg:  '#F8FAFC',
  green:    '#22C55E',
};
 
type PayMethod = 'card' | 'bank' | 'cash';
 
export default function PaymentScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
 
  const [method,  setMethod]  = useState<PayMethod>('card');
  const [cardNum, setCardNum] = useState('');
  const [expiry,  setExpiry]  = useState('');
  const [cvv,     setCvv]     = useState('');
  const [name,    setName]    = useState('');
  const [loading, setLoading] = useState(false);
  const [expiryError, setExpiryError] = useState('');
 
  const TICKET  = BookingStore.ticketFare  || BookingStore.pricePerSeat || 850;
  const SERVICE = BookingStore.serviceFee  || 50;
  const GRAND   = BookingStore.grandTotal  || (TICKET + SERVICE);
  const SEATS   = BookingStore.seats.length > 0 ? BookingStore.seats.join(', ') : '—';
 
  function formatCard(val: string) {
    const digits = val.replace(/\D/g, '').slice(0, 16);
    return digits.replace(/(.{4})/g, '$1 ').trim();
  }
 
  // ✅ Fixed expiry — validates month is 01-12
  function formatExpiry(val: string) {
    const digits = val.replace(/\D/g, '').slice(0, 4);
    setExpiryError('');
    if (digits.length >= 2) {
      const month = parseInt(digits.slice(0, 2));
      if (month < 1 || month > 12) {
        setExpiryError('Month must be between 01 and 12');
        return digits.slice(0, 2);
      }
    }
    if (digits.length >= 3) return digits.slice(0, 2) + '/' + digits.slice(2);
    return digits;
  }
 
  function validateExpiry(val: string): boolean {
    if (val.length < 5) return false;
    const [mm, yy] = val.split('/');
    const month = parseInt(mm);
    const year  = parseInt('20' + yy);
    if (month < 1 || month > 12) {
      setExpiryError('Month must be between 01 and 12');
      return false;
    }
    const now = new Date();
    const expDate = new Date(year, month - 1, 1);
    if (expDate < new Date(now.getFullYear(), now.getMonth(), 1)) {
      setExpiryError('Card has expired');
      return false;
    }
    return true;
  }
 
  function handlePay() {
    if (method === 'card') {
      if (!name.trim()) { alert('Please enter the cardholder name.'); return; }
      if (cardNum.replace(/\s/g,'').length < 16) { alert('Please enter a valid 16-digit card number.'); return; }
      if (!validateExpiry(expiry)) { return; }
      if (cvv.length < 3) { alert('Please enter a valid CVV.'); return; }
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      router.push('/payment-success' as any);
    }, 2000);
  }
 
  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={C.navy} translucent />
 
      <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <View style={styles.headerTop}>
          <TouchableOpacity onPress={() => router.push('/seat-selection' as any)}>
            <Text style={styles.backText}>← Home</Text>
          </TouchableOpacity>
          <View style={styles.headerLogo}>
            <View style={styles.logoBadge}><Text>🚌</Text></View>
            <Text style={styles.logoText}>Bus<Text style={{ color: C.gold }}>Track LK</Text></Text>
          </View>
          <View style={{ width: 70 }} />
        </View>
        <Text style={styles.headerTitle}>Payment</Text>
        <Text style={styles.headerSub}>Complete your booking securely</Text>
      </View>
 
      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
 
        {/* Booking Summary */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>🎫  Booking Summary</Text>
          {[
            { label: 'Route',        value: `${BookingStore.from} → ${BookingStore.to}` },
            { label: 'Bus',          value: `${BookingStore.busName} #${BookingStore.busNo}` },
            { label: 'Departure',    value: `${BookingStore.date} · ${BookingStore.departs}` },
            { label: 'Seat(s)',      value: `${SEATS} (${BookingStore.busType})` },
            { label: 'No. of seats', value: `${BookingStore.seats.length}` },
          ].map((row, i) => (
            <View key={i} style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>{row.label}</Text>
              <Text style={styles.summaryValue}>{row.value}</Text>
            </View>
          ))}
          <View style={styles.summaryDivider} />
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>
              Ticket fare ({BookingStore.seats.length} × Rs. {BookingStore.pricePerSeat})
            </Text>
            <Text style={styles.summaryValue}>Rs. {TICKET.toLocaleString()}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Service fee</Text>
            <Text style={styles.summaryValue}>Rs. {SERVICE}</Text>
          </View>
          <View style={[styles.summaryRow, styles.totalRow]}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>Rs. {GRAND.toLocaleString()}</Text>
          </View>
        </View>
 
        {/* Payment Method */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>💳  Payment Method</Text>
          <View style={styles.methodRow}>
            {([
              { key: 'card', icon: '💳', label: 'Card' },
              { key: 'bank', icon: '🏦', label: 'Bank' },
              { key: 'cash', icon: '💵', label: 'Cash' },
            ] as { key: PayMethod; icon: string; label: string }[]).map(m => (
              <TouchableOpacity key={m.key}
                style={[styles.methodBtn, method === m.key && styles.methodBtnActive]}
                onPress={() => setMethod(m.key)} activeOpacity={0.8}>
                <Text style={styles.methodIcon}>{m.icon}</Text>
                <Text style={[styles.methodLabel, method === m.key && styles.methodLabelActive]}>{m.label}</Text>
                {method === m.key && (
                  <View style={styles.methodCheck}>
                    <Text style={styles.methodCheckText}>✓</Text>
                  </View>
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>
 
        {/* Card Details */}
        {method === 'card' && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>🔐  Card Details</Text>
            <View style={styles.cardPreview}>
              <View style={styles.cardPreviewTop}>
                <Text style={styles.cardPreviewBank}>BusTrack Pay</Text>
                <Text style={styles.cardPreviewChip}>▣</Text>
              </View>
              <Text style={styles.cardPreviewNum}>{cardNum || '•••• •••• •••• ••••'}</Text>
              <View style={styles.cardPreviewBottom}>
                <View>
                  <Text style={styles.cardPreviewSmall}>CARD HOLDER</Text>
                  <Text style={styles.cardPreviewName}>{name || 'YOUR NAME'}</Text>
                </View>
                <View>
                  <Text style={styles.cardPreviewSmall}>EXPIRES</Text>
                  <Text style={styles.cardPreviewName}>{expiry || 'MM/YY'}</Text>
                </View>
              </View>
            </View>
 
            <View style={styles.inputWrap}>
              <Text style={styles.inputLabel}>Cardholder Name</Text>
              <TextInput style={styles.input} value={name} onChangeText={setName}
                placeholder="As on your card" placeholderTextColor={C.muted} autoCapitalize="words" />
            </View>
 
            <View style={styles.inputWrap}>
              <Text style={styles.inputLabel}>Card Number</Text>
              <TextInput style={styles.input} value={cardNum}
                onChangeText={v => setCardNum(formatCard(v))}
                placeholder="1234 5678 9012 3456" placeholderTextColor={C.muted}
                keyboardType="numeric" maxLength={19} />
            </View>
 
            <View style={styles.inputRow2}>
              <View style={[styles.inputWrap, { flex: 1 }]}>
                <Text style={styles.inputLabel}>Expiry Date</Text>
                <TextInput
                  style={[styles.input, !!expiryError && styles.inputErr]}
                  value={expiry}
                  onChangeText={v => setExpiry(formatExpiry(v))}
                  placeholder="MM/YY" placeholderTextColor={C.muted}
                  keyboardType="numeric" maxLength={5} />
                {!!expiryError && <Text style={styles.fieldError}>{expiryError}</Text>}
              </View>
              <View style={[styles.inputWrap, { flex: 1 }]}>
                <Text style={styles.inputLabel}>CVV</Text>
                <TextInput style={styles.input} value={cvv}
                  onChangeText={v => setCvv(v.replace(/\D/g,'').slice(0,3))}
                  placeholder="•••" placeholderTextColor={C.muted}
                  keyboardType="numeric" maxLength={3} secureTextEntry />
              </View>
            </View>
 
            {/* Month hint */}
            <View style={styles.expiryHint}>
              <Text style={styles.expiryHintText}>
                ℹ️ Month must be 01–12. Year is the last 2 digits (e.g. 06/27)
              </Text>
            </View>
          </View>
        )}
 
        {/* Bank Transfer */}
        {method === 'bank' && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>🏦  Bank Transfer Details</Text>
            {[
              { label: 'Bank',         value: 'Bank of Ceylon'      },
              { label: 'Account No',   value: '8001 2345 6789'      },
              { label: 'Account Name', value: 'BusTrack LK Pvt Ltd' },
              { label: 'Reference',    value: 'BT-20240617-1042'    },
            ].map((r, i) => (
              <View key={i} style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>{r.label}</Text>
                <Text style={[styles.summaryValue, { color: C.navy, fontWeight: '600' }]}>{r.value}</Text>
              </View>
            ))}
            <View style={styles.bankNote}>
              <Text style={styles.bankNoteText}>
                ⚠️ Transfer Rs. {GRAND.toLocaleString()} with reference number. Booking confirmed within 30 minutes.
              </Text>
            </View>
          </View>
        )}
 
        {/* Cash */}
        {method === 'cash' && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>💵  Cash at Counter</Text>
            <View style={styles.cashInfo}>
              <Text style={styles.cashEmoji}>🏢</Text>
              <Text style={styles.cashTitle}>Pay at the bus counter</Text>
              <Text style={styles.cashDesc}>
                Present your booking ID at the {BookingStore.from} bus terminal counter at least 15 minutes before departure.
              </Text>
              <View style={styles.cashIdBox}>
                <Text style={styles.cashIdLabel}>Your Booking ID</Text>
                <Text style={styles.cashId}>BT-20240617-1042</Text>
              </View>
            </View>
          </View>
        )}
 
        <View style={styles.securityNote}>
          <Text style={styles.securityText}>🔒 Your payment is secured with 256-bit SSL encryption</Text>
        </View>
 
        <TouchableOpacity
          style={[styles.btnPay, loading && { opacity: 0.75 }]}
          onPress={handlePay} disabled={loading} activeOpacity={0.85}>
          <Text style={styles.btnPayText}>
            {loading ? '⏳  Processing...' : `Pay Rs. ${GRAND.toLocaleString()}  →`}
          </Text>
        </TouchableOpacity>
 
        <View style={{ height: insets.bottom + 20 }} />
      </ScrollView>
    </View>
  );
}
 
const styles = StyleSheet.create({
  root:          { flex: 1, backgroundColor: C.offWhite },
  scroll:        { flex: 1 },
  scrollContent: { paddingHorizontal: 16, paddingTop: 20, paddingBottom: 20 },
  header:        { backgroundColor: C.navy, paddingHorizontal: 20, paddingBottom: 20 },
  headerTop:     { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 },
  backText:      { color: C.white, fontSize: 14, fontWeight: '600' },
  headerLogo:    { flexDirection: 'row', alignItems: 'center', gap: 8 },
  logoBadge:     { width: 28, height: 28, backgroundColor: C.gold, borderRadius: 7, alignItems: 'center', justifyContent: 'center' },
  logoText:      { fontSize: 16, fontWeight: '700', color: C.white },
  headerTitle:   { fontSize: 26, fontWeight: '700', color: C.white, marginBottom: 4 },
  headerSub:     { fontSize: 13, color: 'rgba(255,255,255,0.6)' },
  card:          { backgroundColor: C.white, borderRadius: 18, padding: 20, marginBottom: 14, elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 8 },
  cardTitle:     { fontSize: 14, fontWeight: '700', color: C.navy, marginBottom: 16 },
  summaryRow:    { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 8 },
  summaryLabel:  { fontSize: 13, color: C.muted, flex: 1 },
  summaryValue:  { fontSize: 13, color: C.navy, fontWeight: '500', flex: 1, textAlign: 'right' },
  summaryDivider:{ height: 1, backgroundColor: C.border, marginVertical: 8 },
  totalRow:      { marginTop: 4, paddingTop: 12, borderTopWidth: 2, borderTopColor: C.navy },
  totalLabel:    { fontSize: 16, fontWeight: '700', color: C.navy },
  totalValue:    { fontSize: 20, fontWeight: '700', color: C.gold },
  methodRow:     { flexDirection: 'row', gap: 12 },
  methodBtn:     { flex: 1, borderRadius: 14, borderWidth: 2, borderColor: C.border, padding: 14, alignItems: 'center', backgroundColor: C.offWhite, position: 'relative' },
  methodBtnActive:  { borderColor: C.teal, backgroundColor: 'rgba(26,200,164,0.06)' },
  methodIcon:       { fontSize: 26, marginBottom: 6 },
  methodLabel:      { fontSize: 13, fontWeight: '600', color: C.muted },
  methodLabelActive:{ color: C.teal },
  methodCheck:      { position: 'absolute', top: 6, right: 6, width: 18, height: 18, borderRadius: 9, backgroundColor: C.teal, alignItems: 'center', justifyContent: 'center' },
  methodCheckText:  { color: C.white, fontSize: 10, fontWeight: '700' },
  cardPreview:       { backgroundColor: C.navy, borderRadius: 16, padding: 20, marginBottom: 20 },
  cardPreviewTop:    { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  cardPreviewBank:   { color: C.gold, fontSize: 14, fontWeight: '700' },
  cardPreviewChip:   { color: 'rgba(255,255,255,0.4)', fontSize: 20 },
  cardPreviewNum:    { fontSize: 18, fontWeight: '700', color: C.white, letterSpacing: 2, marginBottom: 20 },
  cardPreviewBottom: { flexDirection: 'row', justifyContent: 'space-between' },
  cardPreviewSmall:  { fontSize: 9, color: 'rgba(255,255,255,0.4)', letterSpacing: 1, marginBottom: 2 },
  cardPreviewName:   { fontSize: 13, color: C.white, fontWeight: '600' },
  inputWrap:     { marginBottom: 14 },
  inputLabel:    { fontSize: 12, fontWeight: '600', color: C.navy, marginBottom: 6 },
  input:         { backgroundColor: C.inputBg, borderRadius: 10, borderWidth: 1.5, borderColor: C.border, paddingHorizontal: 14, height: 48, fontSize: 15, color: C.navy },
  inputErr:      { borderColor: C.error },
  fieldError:    { fontSize: 11, color: C.error, marginTop: 4 },
  inputRow2:     { flexDirection: 'row', gap: 12 },
  expiryHint:    { backgroundColor: 'rgba(26,200,164,0.08)', borderRadius: 8, padding: 10, marginTop: -4, borderWidth: 1, borderColor: 'rgba(26,200,164,0.2)' },
  expiryHintText:{ fontSize: 11, color: C.muted, lineHeight: 16 },
  bankNote:      { backgroundColor: 'rgba(245,166,35,0.1)', borderRadius: 10, padding: 12, marginTop: 8, borderWidth: 1, borderColor: 'rgba(245,166,35,0.2)' },
  bankNoteText:  { fontSize: 12, color: C.navy, lineHeight: 18 },
  cashInfo:      { alignItems: 'center', paddingVertical: 8 },
  cashEmoji:     { fontSize: 40, marginBottom: 12 },
  cashTitle:     { fontSize: 16, fontWeight: '700', color: C.navy, marginBottom: 8 },
  cashDesc:      { fontSize: 13, color: C.muted, textAlign: 'center', lineHeight: 20, marginBottom: 16 },
  cashIdBox:     { backgroundColor: C.offWhite, borderRadius: 12, padding: 16, alignItems: 'center', width: '100%', borderWidth: 1, borderColor: C.border },
  cashIdLabel:   { fontSize: 11, color: C.muted, marginBottom: 4 },
  cashId:        { fontSize: 20, fontWeight: '700', color: C.navy, letterSpacing: 1 },
  securityNote:  { alignItems: 'center', marginBottom: 14 },
  securityText:  { fontSize: 12, color: C.muted },
  btnPay:        { backgroundColor: C.gold, borderRadius: 16, paddingVertical: 18, alignItems: 'center', elevation: 3 },
  btnPayText:    { fontSize: 16, fontWeight: '700', color: C.navy },
});