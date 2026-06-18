import { useRouter } from 'expo-router';
import { useEffect, useRef } from 'react';
import {
  Animated,
  ScrollView,
  Share,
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
  green:    '#22C55E',
};
 
export default function PaymentSuccessScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
 
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim  = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(40)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;
 
  useEffect(() => {
    Animated.spring(scaleAnim, { toValue: 1, friction: 5, tension: 80, useNativeDriver: true }).start();
    Animated.parallel([
      Animated.timing(fadeAnim,  { toValue: 1, duration: 500, delay: 400, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 500, delay: 400, useNativeDriver: true }),
    ]).start();
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.08, duration: 800, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1.00, duration: 800, useNativeDriver: true }),
      ])
    ).start();
  }, []);
 
  // ✅ Real values from BookingStore
  const SEATS   = BookingStore.seats.join(', ') || '—';
  const TICKET  = BookingStore.ticketFare  || BookingStore.pricePerSeat || 0;
  const SERVICE = BookingStore.serviceFee  || 50;
  const GRAND   = BookingStore.grandTotal  || (TICKET + SERVICE);
 
  async function handleShare() {
    await Share.share({
      message:
        'I just booked my bus with BusTrack LK! 🚌\n' +
        `Route: ${BookingStore.from} → ${BookingStore.to}\n` +
        `Bus: ${BookingStore.busName} #${BookingStore.busNo}\n` +
        `Seat(s): ${SEATS} · Booking ID: BT-20240617-1042`,
    });
  }
 
  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={C.navy} translucent />
 
      <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <View style={styles.headerLogo}>
          <View style={styles.logoBadge}><Text>🚌</Text></View>
          <Text style={styles.logoText}>Bus<Text style={{ color: C.gold }}>Track LK</Text></Text>
        </View>
      </View>
 
      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
 
        {/* Success Hero */}
        <View style={styles.successHero}>
          <Animated.View style={[styles.checkOuter, { transform: [{ scale: pulseAnim }] }]}>
            <Animated.View style={[styles.checkInner, { transform: [{ scale: scaleAnim }] }]}>
              <Text style={styles.checkIcon}>✓</Text>
            </Animated.View>
          </Animated.View>
          <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>
            <Text style={styles.successTitle}>Payment Successful!</Text>
            <Text style={styles.successSub}>Your seat is confirmed. Have a great journey! 🎉</Text>
          </Animated.View>
        </View>
 
        {/* Booking ID Banner */}
        <Animated.View style={[styles.bookingIdBanner, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
          <Text style={styles.bookingIdLabel}>Booking ID</Text>
          <Text style={styles.bookingId}>BT-20240617-1042</Text>
          <Text style={styles.bookingIdNote}>Show this ID at the terminal gate</Text>
        </Animated.View>
 
        {/* Ticket Card */}
        <Animated.View style={[styles.ticketCard, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
          <View style={styles.ticketTop}>
            <View style={styles.ticketRoute}>
              <Text style={styles.ticketCity}>{BookingStore.from.split(' ')[0]}</Text>
              <View style={styles.ticketArrowRow}>
                <View style={styles.ticketLine} />
                <Text style={styles.ticketBusIcon}>🚌</Text>
                <View style={styles.ticketLine} />
              </View>
              <Text style={styles.ticketCity}>{BookingStore.to}</Text>
            </View>
          </View>
          <View style={styles.ticketDash}>
            <View style={styles.ticketCircleLeft} />
            <View style={styles.dashLine} />
            <View style={styles.ticketCircleRight} />
          </View>
          <View style={styles.ticketGrid}>
            {[
              { label: 'Seat(s)',    value: SEATS                    },
              { label: 'Bus',        value: BookingStore.busName      },
              { label: 'Bus No',     value: `#${BookingStore.busNo}`  },
              { label: 'Type',       value: BookingStore.busType      },
              { label: 'Departure',  value: BookingStore.departs      },
              { label: 'Arrival',    value: BookingStore.arrives      },
              { label: 'From',       value: BookingStore.from         },
              { label: 'To',         value: BookingStore.to           },
            ].map((item, i) => (
              <View key={i} style={styles.ticketItem}>
                <Text style={styles.ticketItemLabel}>{item.label}</Text>
                <Text style={styles.ticketItemValue}>{item.value}</Text>
              </View>
            ))}
          </View>
        </Animated.View>
 
        {/* Payment Details */}
        <Animated.View style={[styles.card, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
          <Text style={styles.cardTitle}>💳  Payment Details</Text>
          {[
            { label: `Ticket fare (${BookingStore.seats.length} × Rs. ${BookingStore.pricePerSeat})`, value: `Rs. ${TICKET.toLocaleString()}` },
            { label: 'Service fee',  value: `Rs. ${SERVICE}` },
          ].map((r, i) => (
            <View key={i} style={styles.detailRow}>
              <Text style={styles.detailLabel}>{r.label}</Text>
              <Text style={styles.detailValue}>{r.value}</Text>
            </View>
          ))}
          <View style={styles.detailDivider} />
          <View style={styles.detailRow}>
            <Text style={styles.totalLabel}>Amount Paid</Text>
            <Text style={styles.totalValue}>Rs. {GRAND.toLocaleString()}</Text>
          </View>
          <View style={styles.paidBadge}>
            <Text style={styles.paidBadgeText}>✓ PAID</Text>
          </View>
        </Animated.View>
 
        {/* What's Next */}
        <Animated.View style={[styles.card, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
          <Text style={styles.cardTitle}>📋  What's Next?</Text>
          {[
            { icon: '📍', title: 'Track your bus',    desc: 'See live location 30 min before departure.' },
            { icon: '🔔', title: 'Get notified',      desc: 'Alert when bus is 10 minutes away.'         },
            { icon: '🚌', title: 'Board the bus',     desc: `Show booking ID at ${BookingStore.from} gate.` },
            { icon: '⭐', title: 'Rate your journey', desc: 'Share feedback after your trip.'            },
          ].map((s, i) => (
            <View key={i} style={styles.nextStep}>
              <View style={styles.nextStepIcon}>
                <Text style={styles.nextStepEmoji}>{s.icon}</Text>
              </View>
              <View style={styles.nextStepText}>
                <Text style={styles.nextStepTitle}>{s.title}</Text>
                <Text style={styles.nextStepDesc}>{s.desc}</Text>
              </View>
            </View>
          ))}
        </Animated.View>
 
        {/* Action Buttons */}
        <Animated.View style={[styles.actionsBlock, { opacity: fadeAnim }]}>
          <TouchableOpacity style={styles.btnTrack}
            onPress={() => router.push('/live-tracking' as any)} activeOpacity={0.85}>
            <Text style={styles.btnTrackText}>📍  Track My Bus</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.btnShare} onPress={handleShare} activeOpacity={0.8}>
            <Text style={styles.btnShareText}>🔗  Share Booking</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.btnHome}
            onPress={() => router.push('/' as any)} activeOpacity={0.8}>
            <Text style={styles.btnHomeText}>← Back to Home</Text>
          </TouchableOpacity>
        </Animated.View>
 
        <View style={{ height: insets.bottom + 24 }} />
      </ScrollView>
    </View>
  );
}
 
const styles = StyleSheet.create({
  root:          { flex: 1, backgroundColor: C.offWhite },
  scroll:        { flex: 1 },
  scrollContent: { paddingHorizontal: 16, paddingTop: 16, paddingBottom: 20 },
  header:        { backgroundColor: C.navy, paddingHorizontal: 20, paddingBottom: 16, alignItems: 'center' },
  headerLogo:    { flexDirection: 'row', alignItems: 'center', gap: 8 },
  logoBadge:     { width: 28, height: 28, backgroundColor: C.gold, borderRadius: 7, alignItems: 'center', justifyContent: 'center' },
  logoText:      { fontSize: 16, fontWeight: '700', color: C.white },
  successHero:   { backgroundColor: C.navy, marginHorizontal: -16, marginTop: -16, paddingHorizontal: 16, paddingTop: 32, paddingBottom: 48, alignItems: 'center', marginBottom: -24 },
  checkOuter:    { width: 100, height: 100, borderRadius: 50, backgroundColor: 'rgba(34,197,94,0.15)', alignItems: 'center', justifyContent: 'center', marginBottom: 20 },
  checkInner:    { width: 76, height: 76, borderRadius: 38, backgroundColor: C.green, alignItems: 'center', justifyContent: 'center' },
  checkIcon:     { fontSize: 36, color: C.white, fontWeight: '700' },
  successTitle:  { fontSize: 26, fontWeight: '700', color: C.white, textAlign: 'center', marginBottom: 8 },
  successSub:    { fontSize: 14, color: 'rgba(255,255,255,0.65)', textAlign: 'center', lineHeight: 20 },
  bookingIdBanner:{ backgroundColor: C.gold, borderRadius: 16, padding: 18, alignItems: 'center', marginBottom: 14, marginTop: 38 },
  bookingIdLabel: { fontSize: 11, fontWeight: '600', color: C.navy, letterSpacing: 1, marginBottom: 4 },
  bookingId:      { fontSize: 24, fontWeight: '700', color: C.navy, letterSpacing: 2, marginBottom: 4 },
  bookingIdNote:  { fontSize: 12, color: C.navy, opacity: 0.7 },
  ticketCard:    { backgroundColor: C.white, borderRadius: 18, marginBottom: 14, overflow: 'hidden', elevation: 3, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 8 },
  ticketTop:     { backgroundColor: C.navy, padding: 20 },
  ticketRoute:   { alignItems: 'center' },
  ticketCity:    { fontSize: 20, fontWeight: '700', color: C.white },
  ticketArrowRow:{ flexDirection: 'row', alignItems: 'center', gap: 8, marginVertical: 8 },
  ticketLine:    { flex: 1, height: 1.5, backgroundColor: 'rgba(255,255,255,0.3)' },
  ticketBusIcon: { fontSize: 22 },
  ticketDash:    { flexDirection: 'row', alignItems: 'center', marginVertical: -1 },
  ticketCircleLeft: { width: 22, height: 22, borderRadius: 11, backgroundColor: C.offWhite, marginLeft: -11 },
  ticketCircleRight:{ width: 22, height: 22, borderRadius: 11, backgroundColor: C.offWhite, marginRight: -11 },
  dashLine:      { flex: 1, borderTopWidth: 2, borderTopColor: C.border, borderStyle: 'dashed' },
  ticketGrid:    { flexDirection: 'row', flexWrap: 'wrap', padding: 16 },
  ticketItem:    { width: '50%', paddingVertical: 10, paddingHorizontal: 8 },
  ticketItemLabel:{ fontSize: 11, color: C.muted, marginBottom: 3, textTransform: 'uppercase', letterSpacing: 0.5 },
  ticketItemValue:{ fontSize: 13, fontWeight: '600', color: C.navy },
  card:          { backgroundColor: C.white, borderRadius: 18, padding: 20, marginBottom: 14, elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 8 },
  cardTitle:     { fontSize: 14, fontWeight: '700', color: C.navy, marginBottom: 14 },
  detailRow:     { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 7 },
  detailLabel:   { fontSize: 13, color: C.muted, flex: 1 },
  detailValue:   { fontSize: 13, color: C.navy, fontWeight: '500' },
  detailDivider: { height: 1, backgroundColor: C.border, marginVertical: 6 },
  totalLabel:    { fontSize: 15, fontWeight: '700', color: C.navy },
  totalValue:    { fontSize: 18, fontWeight: '700', color: C.gold },
  paidBadge:     { alignSelf: 'flex-end', marginTop: 10, backgroundColor: 'rgba(34,197,94,0.12)', borderRadius: 8, paddingHorizontal: 12, paddingVertical: 5, borderWidth: 1, borderColor: 'rgba(34,197,94,0.25)' },
  paidBadgeText: { fontSize: 12, fontWeight: '700', color: C.green },
  nextStep:      { flexDirection: 'row', alignItems: 'flex-start', gap: 14, marginBottom: 14 },
  nextStepIcon:  { width: 40, height: 40, borderRadius: 20, backgroundColor: C.offWhite, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  nextStepEmoji: { fontSize: 20 },
  nextStepText:  { flex: 1 },
  nextStepTitle: { fontSize: 13, fontWeight: '700', color: C.navy, marginBottom: 2 },
  nextStepDesc:  { fontSize: 12, color: C.muted, lineHeight: 18 },
  actionsBlock:  { gap: 12 },
  btnTrack:      { backgroundColor: C.gold, borderRadius: 14, paddingVertical: 16, alignItems: 'center', elevation: 2 },
  btnTrackText:  { fontSize: 15, fontWeight: '700', color: C.navy },
  btnShare:      { backgroundColor: C.white, borderRadius: 14, paddingVertical: 16, alignItems: 'center', borderWidth: 1.5, borderColor: C.teal },
  btnShareText:  { fontSize: 15, fontWeight: '600', color: C.teal },
  btnHome:       { alignItems: 'center', paddingVertical: 12 },
  btnHomeText:   { fontSize: 14, color: C.muted, fontWeight: '500' },
});