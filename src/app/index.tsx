import { useRouter } from 'expo-router';
import { useRef } from 'react';
import {
  Animated,
  Dimensions,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
 
const { width } = Dimensions.get('window');
 
const C = {
  navy:      '#0B1F3A',
  gold:      '#F5A623',
  goldLight: '#FFD580',
  teal:      '#1AC8A4',
  white:     '#FFFFFF',
  offWhite:  '#F5F7FA',
  muted:     '#6B7A8D',
  border:    'rgba(11,31,58,0.10)',
};
 
const FEATURES = [
  { icon: '📍', title: 'Live Bus Tracking', desc: 'See your bus moving in real time. GPS refreshes every 30 seconds.', accent: C.teal },
  { icon: '💺', title: 'Seat Booking',       desc: 'View the live seat map, pick your spot and pay securely.',         accent: C.gold },
  { icon: '🔔', title: 'Smart Alerts',       desc: 'Get notified when your bus is 10 minutes away or delayed.',        accent: C.teal },
  { icon: '🗺️', title: 'Route Planner',      desc: 'Search by origin & destination see all buses with prices.',        accent: C.gold },
  { icon: '📌', title: 'Nearby Stops',       desc: 'Find the closest bus stops around you using your location.',       accent: C.teal },
  { icon: '⭐', title: 'Saved Routes',       desc: 'Save favourite routes for one-tap searching and re-booking.',      accent: C.gold },
];
 
const STEPS = [
  { num: '1', title: 'Search route',  desc: 'Enter origin, destination, date and bus type.' },
  { num: '2', title: 'Pick your bus', desc: 'Browse buses with seat counts and prices.'     },
  { num: '3', title: 'Select a seat', desc: 'Choose your seat from the live seat map.'      },
  { num: '4', title: 'Pay & track',   desc: 'Pay securely then track your bus live.'        },
];
 
const STATS = [
  { num: '250+',   label: 'Routes'  },
  { num: '1,200+', label: 'Buses'   },
  { num: '30s',    label: 'Refresh' },
  { num: '24/7',   label: 'Support' },
];
 
function SectionTag({ text }: { text: string }) {
  return <Text style={styles.sectionTag}>{text.toUpperCase()}</Text>;
}
 
function FeatureCard({ icon, title, desc, accent }: typeof FEATURES[0]) {
  return (
    <View style={styles.featureCard}>
      <View style={[styles.featIconBox, { backgroundColor: accent + '1A' }]}>
        <Text style={styles.featEmoji}>{icon}</Text>
      </View>
      <Text style={styles.featTitle}>{title}</Text>
      <Text style={styles.featDesc}>{desc}</Text>
    </View>
  );
}
 
function StepCard({ num, title, desc }: typeof STEPS[0]) {
  return (
    <View style={styles.stepCard}>
      <View style={styles.stepNum}>
        <Text style={styles.stepNumText}>{num}</Text>
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.stepTitle}>{title}</Text>
        <Text style={styles.stepDesc}>{desc}</Text>
      </View>
    </View>
  );
}
 
export default function HomeScreen() {
  const router  = useRouter();
  const insets  = useSafeAreaInsets();
  const scrollY = useRef(new Animated.Value(0)).current;
 
  // ── refs for scroll-to ──
  const scrollRef    = useRef<any>(null);
  const howItWorksY  = useRef<number>(0);
 
  const navBg = scrollY.interpolate({
    inputRange: [0, 80],
    outputRange: ['rgba(11,31,58,0.0)', 'rgba(11,31,58,0.98)'],
    extrapolate: 'clamp',
  });
 
  const NAV_HEIGHT = insets.top + 58;
 
  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={C.navy} translucent />
 
      {/* ── Sticky Nav ── */}
      <Animated.View style={[styles.nav, { backgroundColor: navBg, paddingTop: insets.top, height: NAV_HEIGHT }]}>
        <View style={styles.navInner}>
          <View style={styles.navLogo}>
            <View style={styles.busBadge}>
              <Text style={styles.busBadgeText}>🚌</Text>
            </View>
            <Text style={styles.navLogoText}>
              Bus<Text style={{ color: C.gold }}>Track LK</Text>
            </Text>
          </View>
          <View style={styles.navActions}>
            <TouchableOpacity style={styles.btnOutline} onPress={() => router.push('/register' as any)} activeOpacity={0.8}>
              <Text style={styles.btnOutlineText}>Register</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.btnGold} onPress={() => router.push('/login' as any)} activeOpacity={0.8}>
              <Text style={styles.btnGoldText}>Login</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Animated.View>
 
      {/* ── Scrollable Content ── */}
      <Animated.ScrollView
        ref={scrollRef}
        style={styles.scroll}
        showsVerticalScrollIndicator={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: false }
        )}
        scrollEventThrottle={16}
      >
        {/* ── HERO ── */}
        <View style={[styles.hero, { paddingTop: NAV_HEIGHT + 24 }]}>
          <View style={styles.liveBadge}>
            <View style={styles.liveDot} />
            <Text style={styles.liveBadgeText}>Live tracking across Sri Lanka</Text>
          </View>
 
          <Text style={styles.heroTitle}>
            Track Your Bus.{'\n'}
            <Text style={{ color: C.gold }}>Reach on Time.</Text>
          </Text>
 
          <Text style={styles.heroSub}>
            Real time highway bus tracking for Sri Lanka. Know exactly where
            your bus is, book your seat, and never miss a departure again.
          </Text>
 
          <View style={styles.heroCta}>
            <TouchableOpacity
              style={styles.btnHeroPrimary}
              onPress={() => router.push('/register' as any)}
              activeOpacity={0.85}
            >
              <Text style={styles.btnHeroPrimaryText}>Get Started Free</Text>
            </TouchableOpacity>
 
            {/* ✅ FIXED: scrolls to How It Works section */}
            <TouchableOpacity
              style={styles.btnHeroSecondary}
              activeOpacity={0.8}
              onPress={() => scrollRef.current?.scrollTo({ y: howItWorksY.current, animated: true })}
            >
              <Text style={styles.btnHeroSecondaryText}>How it works ↓</Text>
            </TouchableOpacity>
          </View>
 
          <View style={styles.statsRow}>
            {STATS.map((s, i) => (
              <View key={i} style={styles.statItem}>
                <Text style={styles.statNum}>{s.num}</Text>
                <Text style={styles.statLabel}>{s.label}</Text>
              </View>
            ))}
          </View>
        </View>
 
        {/* ── ABOUT ── */}
        <View style={styles.section}>
          <SectionTag text="About BusTrack LK" />
          <Text style={styles.sectionTitle}>Built for Sri Lanka's highways</Text>
          <Text style={styles.sectionSub}>
            A smarter way to travel from Colombo to Kandy, Jaffna to Matara,
            always know where your bus is.
          </Text>
          <View style={styles.routeCard}>
            {[
              { label: 'Colombo Fort', time: '06:30 AM', color: C.teal,        last: false },
              { label: 'Kadawatha',    time: '07:05 AM', color: C.gold + '88', last: false },
              { label: 'Ambepussa',   time: '07:45 AM', color: C.gold + '88', last: false },
              { label: 'Kandy',       time: '09:00 AM', color: C.gold,         last: true  },
            ].map((stop, i) => (
              <View key={i}>
                <View style={styles.routeStop}>
                  <View style={[styles.stopDot, { backgroundColor: stop.color }]} />
                  <Text style={styles.stopLabel}>{stop.label}</Text>
                  <Text style={styles.stopTime}>{stop.time}</Text>
                </View>
                {!stop.last && <View style={styles.stopLine} />}
              </View>
            ))}
            <View style={styles.busPill}>
              <Text style={styles.busPillText}>
                Luxury Express — <Text style={{ color: C.teal }}>Bus #NB-1042</Text>
              </Text>
              <View style={styles.liveIndicator} />
            </View>
          </View>
          {[
            'GPS powered live bus location updated every 30 seconds',
            'Book seats on Luxury and Semi-Luxury buses',
            'Get notified when your bus is 10 minutes away',
            'Available in Sinhala and English',
          ].map((point, i) => (
            <View key={i} style={styles.bulletRow}>
              <View style={styles.checkCircle}>
                <Text style={styles.checkMark}>✓</Text>
              </View>
              <Text style={styles.bulletText}>{point}</Text>
            </View>
          ))}
        </View>
 
        {/* ── FEATURES ── */}
        <View style={[styles.section, { backgroundColor: C.offWhite }]}>
          <SectionTag text="Everything you need" />
          <Text style={styles.sectionTitle}>All features in one app</Text>
          <Text style={styles.sectionSub}>
            From real time tracking to seat booking, every tool a highway traveller needs.
          </Text>
          <View style={styles.featGrid}>
            {FEATURES.map((f, i) => <FeatureCard key={i} {...f} />)}
          </View>
        </View>
 
        {/* ── HOW IT WORKS ── ✅ onLayout captures Y position */}
        <View
          style={styles.section}
          onLayout={(e) => { howItWorksY.current = e.nativeEvent.layout.y; }}
        >
          <SectionTag text="How it works" />
          <Text style={styles.sectionTitle}>Travel in 4 simple steps</Text>
          <Text style={styles.sectionSub}>
            From search to seat booking, the whole process takes under 3 minutes.
          </Text>
          <View style={styles.stepsGrid}>
            {STEPS.map((s, i) => <StepCard key={i} {...s} />)}
          </View>
        </View>
 
        {/* ── CTA ── */}
        <View style={styles.ctaSection}>
          <Text style={styles.ctaTitle}>
            Ready to travel <Text style={{ color: C.gold }}>smarter?</Text>
          </Text>
          <Text style={styles.ctaSub}>
            Join thousands of Sri Lankan travellers who track and book their
            highway buses with BusTrack LK.
          </Text>
          <TouchableOpacity style={styles.btnCtaReg} onPress={() => router.push('/register' as any)} activeOpacity={0.85}>
            <Text style={styles.btnCtaRegText}>Create Free Account</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.btnCtaLogin} onPress={() => router.push('/login' as any)} activeOpacity={0.8}>
            <Text style={styles.btnCtaLoginText}>Already have an account? Login</Text>
          </TouchableOpacity>
        </View>
 
        {/* ── FOOTER ── */}
        <View style={[styles.footer, { paddingBottom: insets.bottom + 16 }]}>
          <Text style={styles.footerText}>
            © 2026 <Text style={{ color: C.gold }}>BusTrack LK</Text> — Highway Bus Tracking for Sri Lanka
          </Text>
        </View>
      </Animated.ScrollView>
    </View>
  );
}
 
const styles = StyleSheet.create({
  root:   { flex: 1, backgroundColor: C.white },
  scroll: { flex: 1 },
 
  nav: { position: 'absolute', top: 0, left: 0, right: 0, zIndex: 100 },
  navInner: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20 },
  navLogo:        { flexDirection: 'row', alignItems: 'center', gap: 10 },
  busBadge:       { width: 32, height: 32, backgroundColor: C.gold, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  busBadgeText:   { fontSize: 16 },
  navLogoText:    { fontSize: 18, fontWeight: '700', color: C.white },
  navActions:     { flexDirection: 'row', gap: 8 },
  btnOutline:     { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 8, borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.5)' },
  btnOutlineText: { color: C.white, fontSize: 13, fontWeight: '600' },
  btnGold:        { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 8, backgroundColor: C.gold },
  btnGoldText:    { color: C.navy, fontSize: 13, fontWeight: '700' },
 
  hero:               { backgroundColor: C.navy, paddingHorizontal: 24, paddingBottom: 40 },
  liveBadge:          { flexDirection: 'row', alignItems: 'center', gap: 8, alignSelf: 'flex-start', backgroundColor: 'rgba(245,166,35,0.15)', borderWidth: 1, borderColor: 'rgba(245,166,35,0.3)', borderRadius: 100, paddingHorizontal: 14, paddingVertical: 6, marginBottom: 20 },
  liveDot:            { width: 7, height: 7, borderRadius: 4, backgroundColor: C.teal },
  liveBadgeText:      { color: C.gold, fontSize: 12, fontWeight: '500' },
  heroTitle:          { fontSize: 38, fontWeight: '700', color: C.white, lineHeight: 46, marginBottom: 16 },
  heroSub:            { fontSize: 16, color: 'rgba(255,255,255,0.65)', lineHeight: 26, marginBottom: 28 },
  heroCta:            { flexDirection: 'row', gap: 12, marginBottom: 36, flexWrap: 'wrap' },
  btnHeroPrimary:     { paddingHorizontal: 24, paddingVertical: 14, backgroundColor: C.gold, borderRadius: 10 },
  btnHeroPrimaryText: { color: C.navy, fontSize: 15, fontWeight: '700' },
  btnHeroSecondary:     { paddingHorizontal: 20, paddingVertical: 14, borderRadius: 10, borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.3)' },
  btnHeroSecondaryText: { color: C.white, fontSize: 15, fontWeight: '500' },
  statsRow:  { flexDirection: 'row', justifyContent: 'space-between', borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.1)', paddingTop: 24 },
  statItem:  { alignItems: 'center' },
  statNum:   { fontSize: 22, fontWeight: '700', color: C.gold },
  statLabel: { fontSize: 11, color: 'rgba(255,255,255,0.5)', marginTop: 2 },
 
  section:      { backgroundColor: C.white, paddingHorizontal: 24, paddingVertical: 48 },
  sectionTag:   { fontSize: 11, fontWeight: '600', color: C.teal, letterSpacing: 1.2, marginBottom: 8 },
  sectionTitle: { fontSize: 26, fontWeight: '700', color: C.navy, marginBottom: 10 },
  sectionSub:   { fontSize: 15, color: C.muted, lineHeight: 24, marginBottom: 28 },
 
  routeCard:    { backgroundColor: C.navy, borderRadius: 16, padding: 24, marginBottom: 24 },
  routeStop:    { flexDirection: 'row', alignItems: 'center', gap: 14 },
  stopDot:      { width: 12, height: 12, borderRadius: 6 },
  stopLabel:    { color: C.white, fontSize: 14, flex: 1 },
  stopTime:     { color: C.gold, fontSize: 12, fontWeight: '500' },
  stopLine:     { width: 2, height: 24, backgroundColor: 'rgba(255,255,255,0.2)', marginLeft: 5, marginVertical: 2 },
  busPill:      { marginTop: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: 'rgba(26,200,164,0.15)', borderWidth: 1, borderColor: 'rgba(26,200,164,0.3)', borderRadius: 10, padding: 12 },
  busPillText:  { color: C.white, fontSize: 13 },
  liveIndicator:{ width: 8, height: 8, borderRadius: 4, backgroundColor: C.teal },
 
  bulletRow:   { flexDirection: 'row', alignItems: 'flex-start', gap: 12, marginBottom: 12 },
  checkCircle: { width: 22, height: 22, borderRadius: 11, backgroundColor: 'rgba(26,200,164,0.12)', alignItems: 'center', justifyContent: 'center', marginTop: 1 },
  checkMark:   { fontSize: 12, color: C.teal, fontWeight: '700' },
  bulletText:  { flex: 1, fontSize: 14, color: C.navy, lineHeight: 22 },
 
  featGrid:    { flexDirection: 'row', flexWrap: 'wrap', gap: 14 },
  featureCard: { width: (width - 48 - 14) / 2, backgroundColor: C.white, borderRadius: 14, padding: 18, borderWidth: 1, borderColor: C.border },
  featIconBox: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  featEmoji:   { fontSize: 22 },
  featTitle:   { fontSize: 13, fontWeight: '600', color: C.navy, marginBottom: 6 },
  featDesc:    { fontSize: 12, color: C.muted, lineHeight: 18 },
 
  stepsGrid:   { gap: 14 },
  stepCard:    { flexDirection: 'row', alignItems: 'flex-start', gap: 16, backgroundColor: C.offWhite, borderRadius: 14, padding: 18 },
  stepNum:     { width: 40, height: 40, borderRadius: 20, backgroundColor: C.navy, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  stepNumText: { color: C.gold, fontSize: 16, fontWeight: '700' },
  stepTitle:   { fontSize: 14, fontWeight: '600', color: C.navy, marginBottom: 4 },
  stepDesc:    { fontSize: 13, color: C.muted, lineHeight: 20 },
 
  ctaSection:      { backgroundColor: C.navy, padding: 48, alignItems: 'center' },
  ctaTitle:        { fontSize: 26, fontWeight: '700', color: C.white, textAlign: 'center', marginBottom: 12 },
  ctaSub:          { fontSize: 14, color: 'rgba(255,255,255,0.6)', textAlign: 'center', lineHeight: 22, marginBottom: 28 },
  btnCtaReg:       { width: '100%', backgroundColor: C.gold, borderRadius: 10, paddingVertical: 16, alignItems: 'center', marginBottom: 12 },
  btnCtaRegText:   { color: C.navy, fontSize: 15, fontWeight: '700' },
  btnCtaLogin:     { width: '100%', borderRadius: 10, paddingVertical: 16, alignItems: 'center', borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.3)' },
  btnCtaLoginText: { color: C.white, fontSize: 14, fontWeight: '500' },
 
  footer:     { backgroundColor: '#07152A', padding: 24, alignItems: 'center' },
  footerText: { fontSize: 12, color: 'rgba(255,255,255,0.35)', textAlign: 'center' },
});