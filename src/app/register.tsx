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
 
interface FormData {
  fullName: string; email: string; phone: string;
  password: string; confirmPassword: string;
}
interface FormErrors {
  fullName?: string; email?: string; phone?: string;
  password?: string; confirmPassword?: string;
}
 
function InputField({ label, value, onChangeText, placeholder, keyboardType, secureTextEntry, error, icon, maxLength }: {
  label: string; value: string; onChangeText: (t: string) => void;
  placeholder: string; keyboardType?: any; secureTextEntry?: boolean;
  error?: string; icon: string; maxLength?: number;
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
          autoCapitalize={keyboardType === 'email-address' ? 'none' : 'words'}
          onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
          maxLength={maxLength}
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
 
export default function RegisterScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
 
  const [form, setForm] = useState<FormData>({ fullName: '', email: '', phone: '', password: '', confirmPassword: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);
 
  const set = (key: keyof FormData) => (val: string) => setForm(f => ({ ...f, [key]: val }));
 
  function validate(): boolean {
    const e: FormErrors = {};
    if (!form.fullName.trim()) e.fullName = 'Full name is required.';
    if (!form.email.trim()) e.email = 'Email address is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email address.';
    if (!form.phone.trim()) e.phone = 'Phone number is required.';
    // ✅ Strict 10-digit Sri Lankan phone validation
    else if (!/^0\d{9}$/.test(form.phone.replace(/\s/g, ''))) e.phone = 'Enter a valid 10-digit Sri Lankan number (e.g. 0771234567).';
    if (!form.password) e.password = 'Password is required.';
    else if (form.password.length < 8) e.password = 'Password must be at least 8 characters.';
    if (!form.confirmPassword) e.confirmPassword = 'Please confirm your password.';
    else if (form.password !== form.confirmPassword) e.confirmPassword = 'Passwords do not match.';
    setErrors(e);
    return Object.keys(e).length === 0;
  }
 
  function handleRegister() {
    if (!validate()) return;
    if (!agreed) { Alert.alert('Terms Required', 'Please agree to the Terms & Conditions to continue.'); return; }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      Alert.alert('Account Created!', 'Welcome to BusTrack LK. Please login to continue.', [
        { text: 'Go to Login', onPress: () => router.push('/login' as any) },
      ]);
    }, 1500);
  }
 
  function strength(): { label: string; color: string; width: string } {
    const p = form.password;
    if (!p) return { label: '', color: 'transparent', width: '0%' };
    let score = 0;
    if (p.length >= 8) score++;
    if (/[A-Z]/.test(p)) score++;
    if (/[0-9]/.test(p)) score++;
    if (/[^A-Za-z0-9]/.test(p)) score++;
    if (score <= 1) return { label: 'Weak',   color: C.error, width: '25%' };
    if (score === 2) return { label: 'Fair',   color: C.gold,  width: '50%' };
    if (score === 3) return { label: 'Good',   color: C.teal,  width: '75%' };
    return              { label: 'Strong', color: '#22C55E', width: '100%' };
  }
  const str = strength();
 
  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={C.navy} translucent />
 
      <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <View style={styles.headerInner}>
          <TouchableOpacity style={styles.backBtn} onPress={() => router.push('/' as any)}>
            <Text style={styles.backArrow}>← Home</Text>
          </TouchableOpacity>
          <View style={styles.headerLogo}>
            <View style={styles.logoBadge}><Text style={styles.logoBadgeText}>🚌</Text></View>
            <Text style={styles.logoText}>Bus<Text style={{ color: C.gold }}>Track LK</Text></Text>
          </View>
          <View style={{ width: 70 }} />
        </View>
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>Create Account</Text>
          <Text style={styles.headerSub}>Join thousands of Sri Lankan travellers booking smarter.</Text>
        </View>
      </View>
 
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'} keyboardVerticalOffset={0}>
        <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
          <View style={styles.card}>
            <InputField label="Full Name" icon="👤" value={form.fullName}
              onChangeText={set('fullName')} placeholder="Your Name" error={errors.fullName} />
            <InputField label="Email Address" icon="✉️" value={form.email}
              onChangeText={set('email')} placeholder="youremail@example.com"
              keyboardType="email-address" error={errors.email} />
 
            {/* ✅ Phone: max 10 digits, numeric keyboard */}
            <InputField label="Phone Number" icon="📞" value={form.phone}
              onChangeText={v => set('phone')(v.replace(/\D/g,'').slice(0, 10))}
              placeholder="0771234567" keyboardType="phone-pad"
              error={errors.phone} maxLength={10} />
            {form.phone.length > 0 && (
              <View style={styles.phoneCounter}>
                <Text style={[styles.phoneCounterText, form.phone.length === 10 && styles.phoneCounterDone]}>
                  {form.phone.length}/10 digits
                  {form.phone.length === 10 ? '  ✓' : ''}
                </Text>
              </View>
            )}
 
            <InputField label="Password" icon="🔒" value={form.password}
              onChangeText={set('password')} placeholder="Minimum 8 characters"
              secureTextEntry error={errors.password} />
 
            {form.password.length > 0 && (
              <View style={styles.strengthWrap}>
                <View style={styles.strengthTrack}>
                  <View style={[styles.strengthBar, { width: str.width as any, backgroundColor: str.color }]} />
                </View>
                <Text style={[styles.strengthLabel, { color: str.color }]}>{str.label}</Text>
              </View>
            )}
 
            <InputField label="Confirm Password" icon="🔒" value={form.confirmPassword}
              onChangeText={set('confirmPassword')} placeholder="Re-enter your password"
              secureTextEntry error={errors.confirmPassword} />
 
            <TouchableOpacity style={styles.termsRow} onPress={() => setAgreed(a => !a)} activeOpacity={0.7}>
              <View style={[styles.checkbox, agreed && styles.checkboxChecked]}>
                {agreed && <Text style={styles.checkTick}>✓</Text>}
              </View>
              <Text style={styles.termsText}>
                I agree to the <Text style={styles.termsLink}>Terms & Conditions</Text> and <Text style={styles.termsLink}>Privacy Policy</Text>
              </Text>
            </TouchableOpacity>
 
            <TouchableOpacity style={[styles.btnRegister, loading && { opacity: 0.7 }]}
              onPress={handleRegister} disabled={loading} activeOpacity={0.85}>
              <Text style={styles.btnRegisterText}>{loading ? 'Creating Account...' : 'Create Account'}</Text>
            </TouchableOpacity>
 
            <View style={styles.divider}>
              <View style={styles.dividerLine} /><Text style={styles.dividerText}>or</Text><View style={styles.dividerLine} />
            </View>
 
            <TouchableOpacity style={styles.loginRow} onPress={() => router.push('/login' as any)}>
              <Text style={styles.loginRowText}>Already have an account? <Text style={styles.loginLink}>Login</Text></Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.homeRow} onPress={() => router.push('/' as any)}>
              <Text style={styles.homeRowText}>← Back to Home</Text>
            </TouchableOpacity>
          </View>
 
          <View style={styles.benefitsRow}>
            {['🔒 Secure', '⚡ Fast Booking', '🇱🇰 Sri Lanka'].map((b, i) => (
              <View key={i} style={styles.benefitChip}><Text style={styles.benefitText}>{b}</Text></View>
            ))}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}
 
const styles = StyleSheet.create({
  root:   { flex: 1, backgroundColor: C.offWhite },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: 20, paddingTop: 24, paddingBottom: 40 },
  header:        { backgroundColor: C.navy, paddingBottom: 28, paddingHorizontal: 20 },
  headerInner:   { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 },
  backBtn:       { paddingVertical: 4 },
  backArrow:     { color: C.white, fontSize: 14, fontWeight: '600' },
  headerLogo:    { flexDirection: 'row', alignItems: 'center', gap: 8 },
  logoBadge:     { width: 28, height: 28, backgroundColor: C.gold, borderRadius: 7, alignItems: 'center', justifyContent: 'center' },
  logoBadgeText: { fontSize: 14 },
  logoText:      { fontSize: 16, fontWeight: '700', color: C.white },
  headerContent: { paddingHorizontal: 4 },
  headerTitle:   { fontSize: 28, fontWeight: '700', color: C.white, marginBottom: 6 },
  headerSub:     { fontSize: 14, color: 'rgba(255,255,255,0.6)', lineHeight: 20 },
  card:          { backgroundColor: C.white, borderRadius: 20, padding: 24, marginBottom: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 12, elevation: 3 },
  fieldWrap:     { marginBottom: 18 },
  fieldLabel:    { fontSize: 13, fontWeight: '600', color: C.navy, marginBottom: 8 },
  inputRow:      { flexDirection: 'row', alignItems: 'center', backgroundColor: C.inputBg, borderRadius: 12, borderWidth: 1.5, borderColor: C.border, paddingHorizontal: 14 },
  inputFocused:  { borderColor: C.teal, backgroundColor: C.white },
  inputError:    { borderColor: C.error },
  inputIcon:     { fontSize: 16, marginRight: 10 },
  input:         { flex: 1, height: 50, fontSize: 15, color: C.navy },
  eyeBtn:        { padding: 8 },
  eyeIcon:       { fontSize: 16 },
  errorText:     { fontSize: 12, color: C.error, marginTop: 5, marginLeft: 2 },
  phoneCounter:  { marginTop: -12, marginBottom: 6, paddingHorizontal: 2 },
  phoneCounterText: { fontSize: 11, color: C.muted },
  phoneCounterDone: { color: '#22C55E', fontWeight: '600' },
  strengthWrap:  { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: -10, marginBottom: 14 },
  strengthTrack: { flex: 1, height: 4, backgroundColor: C.border, borderRadius: 2, overflow: 'hidden' },
  strengthBar:   { height: 4, borderRadius: 2 },
  strengthLabel: { fontSize: 12, fontWeight: '600', minWidth: 44 },
  termsRow:      { flexDirection: 'row', alignItems: 'flex-start', gap: 12, marginBottom: 24, marginTop: 4 },
  checkbox:      { width: 22, height: 22, borderRadius: 6, borderWidth: 2, borderColor: C.border, alignItems: 'center', justifyContent: 'center', marginTop: 1, flexShrink: 0 },
  checkboxChecked:{ backgroundColor: C.teal, borderColor: C.teal },
  checkTick:     { color: C.white, fontSize: 13, fontWeight: '700' },
  termsText:     { flex: 1, fontSize: 13, color: C.muted, lineHeight: 20 },
  termsLink:     { color: C.teal, fontWeight: '600' },
  btnRegister:   { backgroundColor: C.gold, borderRadius: 14, paddingVertical: 16, alignItems: 'center', marginBottom: 20 },
  btnRegisterText:{ fontSize: 16, fontWeight: '700', color: C.navy },
  divider:       { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 20 },
  dividerLine:   { flex: 1, height: 1, backgroundColor: C.border },
  dividerText:   { fontSize: 13, color: C.muted },
  loginRow:      { alignItems: 'center', marginBottom: 12 },
  loginRowText:  { fontSize: 14, color: C.muted },
  loginLink:     { color: C.teal, fontWeight: '700' },
  homeRow:       { alignItems: 'center' },
  homeRowText:   { fontSize: 13, color: C.muted },
  benefitsRow:   { flexDirection: 'row', justifyContent: 'center', gap: 10, flexWrap: 'wrap' },
  benefitChip:   { backgroundColor: C.white, borderRadius: 100, paddingHorizontal: 14, paddingVertical: 8, borderWidth: 1, borderColor: C.border },
  benefitText:   { fontSize: 12, color: C.navy, fontWeight: '500' },
});