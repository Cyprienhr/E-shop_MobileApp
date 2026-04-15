import React from 'react';
import {
  Alert,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { StackScreenProps } from '@react-navigation/stack';
import { AuthStackParamList } from '../../navigation/types';
import { AuthTextField } from '../../components/auth/AuthTextField';
import { SocialGoogleButton } from '../../components/auth/SocialGoogleButton';
import { signInWithGoogle } from '../../services/googleAuth';
import { useAppContext } from '../../context/AppContext';

type Props = StackScreenProps<AuthStackParamList, 'SignIn'>;

export function SignInScreen({ navigation }: Props) {
  const { signIn } = useAppContext();
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [hidePassword, setHidePassword] = React.useState(true);

  const canSubmit = email.trim().length > 0 && password.length > 0;

  const onGooglePress = async () => {
    const result = await signInWithGoogle();
    if (result.ok) {
      Alert.alert('Google Sign-In', 'Signed in successfully.');
      return;
    }

    if (result.reason === 'cancelled') {
      return;
    }

    if (result.reason === 'config_missing') {
      Alert.alert(
        'Google Sign-In Configuration',
        result.errorMessage ?? 'Google web client id is missing.',
      );
      return;
    }

    if (result.reason === 'play_services_not_available') {
      Alert.alert(
        'Google Play Services',
        'Google Play Services are not available or need update on this device.',
      );
      return;
    }

    Alert.alert(
      'Google Sign-In Failed',
      result.errorMessage ?? 'Please verify your Google/Firebase app setup.',
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Pressable style={styles.headerRow} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={28} color="#5651B4" />
          <Text style={styles.headerTitle}>Sign In</Text>
        </Pressable>

        <View style={styles.form}>
          <AuthTextField
            label="E-mail"
            placeholder="example@gmail.com"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
          />
          <AuthTextField
            label="Password"
            placeholder="**********"
            secureTextEntry={hidePassword}
            showEye
            eyeOff={hidePassword}
            onEyePress={() => setHidePassword(prev => !prev)}
            value={password}
            onChangeText={setPassword}
          />

          <Pressable
            style={[styles.primaryButton, !canSubmit && styles.primaryButtonDisabled]}
            disabled={!canSubmit}
            onPress={() => {
              const result = signIn(email.trim(), password);
              if (!result.ok) {
                Alert.alert('Sign In', result.message ?? 'Unable to sign in.');
              }
            }}>
            <Text style={styles.primaryButtonText}>Sign In</Text>
          </Pressable>

          <View style={styles.dividerRow}>
            <View style={styles.line} />
            <Text style={styles.dividerText}>Or sign in with</Text>
            <View style={styles.line} />
          </View>

          <SocialGoogleButton onPress={onGooglePress} />

          <Pressable
            style={styles.bottomLinkWrap}
            onPress={() => navigation.navigate('SignUp')}>
            <Text style={styles.bottomLinkText}>
              Don't have an account? <Text style={styles.bottomStrong}>Sign Up</Text>
            </Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F4F4F4',
  },
  container: {
    flex: 1,
    paddingHorizontal: 33,
    paddingTop: 24,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  headerTitle: {
    fontSize: 24,
    color: '#5651B4',
    fontWeight: '700',
  },
  form: {
    marginTop: 68,
  },
  primaryButton: {
    marginTop: 28,
    height: 61,
    borderRadius: 10,
    backgroundColor: '#5651B4',
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonDisabled: {
    opacity: 0.55,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 39 / 2,
    fontWeight: '700',
  },
  dividerRow: {
    marginTop: 58,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: '#D5D5D5',
  },
  dividerText: {
    marginHorizontal: 10,
    color: '#5651B4',
    fontSize: 19,
    fontWeight: '500',
  },
  bottomLinkWrap: {
    marginTop: 56,
    alignItems: 'center',
  },
  bottomLinkText: {
    color: '#5350B8',
    fontSize: 34 / 2,
    fontWeight: '500',
  },
  bottomStrong: {
    fontWeight: '700',
  },
});
