import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
 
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
};
 
function InputField({ label, value, onChangeText, placeholder, keyboardType, secureTextEntry, error, icon }: {
  label: string; value: string; onChangeText: (t: string) => void;
  placeholder: string; keyboardType?: any; secureTextEntry?: boolean; error?: string; icon: string;
}) {
  const [focused, setFocused] = useState(false);
  const [showPass, setShowPass] = useState(false);
  return (
    <View style={styles.fieldWrap}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <View style={[styles.inputRow, focused && styles.inputFocused, !!error && styles.inputError]}>
        <Text style={styles.inputIcon}>{icon}</Text>
        <TextInput
          style={styles.input} value={value} onChangeText={onChangeText}
          placeholder={placeholder} placeholderTextColor={C.muted}
          keyboardType={keyboardType || 'default'}
          secureTextEntry={secureTextEntry && !showPass}
          autoCapitalize="none"
          onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
        />
        {secureTextEntry && (
          <TouchableOpacity onPress={() => setShowPass(p => !p)} style={styles.eyeBtn}>
            <Text style={styles.eyeIcon}>{showPass ? '🙈' : '👁️'}</Text>
          </TouchableOpacity>
        )}
      </View>
      {!!error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
}
 
export default function LoginScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
 
  const [email,    setEmail]    = useState('');
  const [password, setPassword] = useState('');
  const [errors,   setErrors]   = useState<{ email?: string; password?: string }>({});
  const [loading,  setLoading]  = useState(false);
  const [remember, setRemember] = useState(false);
 
  function validate(): boolean {
    const e: { email?: string; password?: string } = {};
    if (!email.trim()) e.email = 'Email address is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = 'Enter a valid email address.';
    if (!password) e.password = 'Password is required.';
    else if (password.length < 8) e.password = 'Password must be at least 8 characters.';
    setErrors(e);
    return Object.keys(e).length === 0;
  }
 
  function handleLogin() {
    if (!validate()) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      router.push('/journey-planner' as any);
    }, 1500);
  }
 
  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={C.navy} translucent />
 
      {/* HEADER — padded by status bar height */}
      <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <View style={styles.headerInner}>
          <TouchableOpacity style={styles.backBtn} onPress={() => router.push('/' as any)}>
            <Text style={styles.backArrow}>←</Text>
          </TouchableOpacity>
          <View style={styles.headerLogo}>
            <View style={styles.logoBadge}>
              <Text style={styles.logoBadgeText}>🚌</Text>
            </View>
            <Text style={styles.logoText}>
              Bus<Text style={{ color: C.gold }}>Track LK</Text>
            </Text>
          </View>
          <View style={{ width: 36 }} />
        </View>
 
        <View style={styles.headerContent}>
          <View style={styles.avatarRing}>
            <Text style={styles.avatarEmoji}>👋</Text>
          </View>
          <Text style={styles.headerTitle}>Welcome back!</Text>
          <Text style={styles.headerSub}>Login to track your bus and manage your bookings.</Text>
        </View>
      </View>
 
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
 
          <View style={styles.card}>
            <InputField label="Email Address" icon="✉️" value={email} onChangeText={setEmail}
              placeholder="youremail@example.com" keyboardType="email-address" error={errors.email} />
            <InputField label="Password" icon="🔒" value={password} onChangeText={setPassword}
              placeholder="Enter your password" secureTextEntry error={errors.password} />
 
            <View style={styles.optionsRow}>
              <TouchableOpacity style={styles.rememberRow} onPress={() => setRemember(r => !r)} activeOpacity={0.7}>
                <View style={[styles.checkbox, remember && styles.checkboxChecked]}>
                  {remember && <Text style={styles.checkTick}>✓</Text>}
                </View>
                <Text style={styles.rememberText}>Remember me</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => Alert.alert('Reset Password', 'We will send a reset link to your email.', [{ text: 'OK' }])}>
                <Text style={styles.forgotText}>Forgot password?</Text>
              </TouchableOpacity>
            </View>
 
            <TouchableOpacity style={[styles.btnLogin, loading && { opacity: 0.7 }]}
              onPress={handleLogin} disabled={loading} activeOpacity={0.85}>
              <Text style={styles.btnLoginText}>{loading ? 'Logging in...' : 'Login'}</Text>
            </TouchableOpacity>
 
            <View style={styles.divider}>
              <View style={styles.dividerLine} /><Text style={styles.dividerText}>or</Text><View style={styles.dividerLine} />
            </View>
 
            <TouchableOpacity style={styles.registerRow} onPress={() => router.push('/register' as any)}>
              <Text style={styles.registerRowText}>Don't have an account? <Text style={styles.registerLink}>Register</Text></Text>
            </TouchableOpacity>
 
            <TouchableOpacity style={styles.homeRow} onPress={() => router.push('/' as any)}>
              <Text style={styles.homeRowText}>← Back to Home</Text>
            </TouchableOpacity>
          </View>
 
          <View style={styles.infoStrip}>
            {[['🔒','Secure login'],['🚌','250+ routes'],['📍','Live tracking']].map(([icon, label], i) => (
              <View key={i} style={styles.infoItem}>
                <Text style={styles.infoIcon}>{icon}</Text>
                <Text style={styles.infoText}>{label}</Text>
              </View>
            ))}
          </View>
 
          <View style={styles.demoTip}>
            <Text style={styles.demoTipTitle}>💡 First time?</Text>
            <Text style={styles.demoTipText}>Create a free account to book seats, track buses and get live alerts across Sri Lanka.</Text>
            <TouchableOpacity onPress={() => router.push('/register' as any)}>
              <Text style={styles.demoTipLink}>Create free account →</Text>
            </TouchableOpacity>
          </View>
 
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}
 
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: C.offWhite },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: 20, paddingTop: 24, paddingBottom: 40 },
 
  header: { backgroundColor: C.navy, paddingBottom: 32, paddingHorizontal: 20 },
  headerInner: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 },
  backBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(255,255,255,0.12)', alignItems: 'center', justifyContent: 'center' },
  backArrow: { color: C.white, fontSize: 18, fontWeight: '600' },
  headerLogo: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  logoBadge: { width: 28, height: 28, backgroundColor: C.gold, borderRadius: 7, alignItems: 'center', justifyContent: 'center' },
  logoBadgeText: { fontSize: 14 },
  logoText: { fontSize: 16, fontWeight: '700', color: C.white },
  headerContent: { alignItems: 'center' },
  avatarRing: { width: 64, height: 64, borderRadius: 32, backgroundColor: 'rgba(245,166,35,0.15)', borderWidth: 2, borderColor: 'rgba(245,166,35,0.3)', alignItems: 'center', justifyContent: 'center', marginBottom: 14 },
  avatarEmoji: { fontSize: 30 },
  headerTitle: { fontSize: 26, fontWeight: '700', color: C.white, marginBottom: 6 },
  headerSub: { fontSize: 14, color: 'rgba(255,255,255,0.6)', textAlign: 'center', lineHeight: 20 },
 
  card: { backgroundColor: C.white, borderRadius: 20, padding: 24, marginBottom: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 12, elevation: 3 },
 
  fieldWrap: { marginBottom: 18 },
  fieldLabel: { fontSize: 13, fontWeight: '600', color: C.navy, marginBottom: 8 },
  inputRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: C.inputBg, borderRadius: 12, borderWidth: 1.5, borderColor: C.border, paddingHorizontal: 14 },
  inputFocused: { borderColor: C.teal, backgroundColor: C.white },
  inputError: { borderColor: C.error },
  inputIcon: { fontSize: 16, marginRight: 10 },
  input: { flex: 1, height: 50, fontSize: 15, color: C.navy },
  eyeBtn: { padding: 8 },
  eyeIcon: { fontSize: 16 },
  errorText: { fontSize: 12, color: C.error, marginTop: 5, marginLeft: 2 },
 
  optionsRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24, marginTop: 4 },
  rememberRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  checkbox: { width: 20, height: 20, borderRadius: 5, borderWidth: 2, borderColor: C.border, alignItems: 'center', justifyContent: 'center' },
  checkboxChecked: { backgroundColor: C.teal, borderColor: C.teal },
  checkTick: { color: C.white, fontSize: 12, fontWeight: '700' },
  rememberText: { fontSize: 13, color: C.muted },
  forgotText: { fontSize: 13, color: C.teal, fontWeight: '600' },
 
  btnLogin: { backgroundColor: C.gold, borderRadius: 14, paddingVertical: 16, alignItems: 'center', marginBottom: 20 },
  btnLoginText: { fontSize: 16, fontWeight: '700', color: C.navy },
 
  divider: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 20 },
  dividerLine: { flex: 1, height: 1, backgroundColor: C.border },
  dividerText: { fontSize: 13, color: C.muted },
 
  registerRow: { alignItems: 'center', marginBottom: 12 },
  registerRowText: { fontSize: 14, color: C.muted },
  registerLink: { color: C.teal, fontWeight: '700' },
  homeRow: { alignItems: 'center' },
  homeRowText: { fontSize: 13, color: C.muted },
 
  infoStrip: { flexDirection: 'row', justifyContent: 'center', gap: 10, marginBottom: 16, flexWrap: 'wrap' },
  infoItem: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: C.white, borderRadius: 100, paddingHorizontal: 14, paddingVertical: 8, borderWidth: 1, borderColor: C.border },
  infoIcon: { fontSize: 14 },
  infoText: { fontSize: 12, color: C.navy, fontWeight: '500' },
 
  demoTip: { backgroundColor: 'rgba(26,200,164,0.08)', borderRadius: 14, padding: 18, borderWidth: 1, borderColor: 'rgba(26,200,164,0.2)' },
  demoTipTitle: { fontSize: 14, fontWeight: '700', color: C.navy, marginBottom: 6 },
  demoTipText: { fontSize: 13, color: C.muted, lineHeight: 20, marginBottom: 10 },
  demoTipLink: { fontSize: 13, color: C.teal, fontWeight: '700' },
});