import React from 'react';
import {
  Alert,
  Linking,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { StackScreenProps } from '@react-navigation/stack';
import { AuthStackParamList } from '../../navigation/types';
import { AuthTextField } from '../../components/auth/AuthTextField';
import { SocialGoogleButton } from '../../components/auth/SocialGoogleButton';
import { signInWithGoogle } from '../../services/googleAuth';
import { useAppContext } from '../../context/AppContext';

type Props = StackScreenProps<AuthStackParamList, 'SignUp'>;

export function SignUpScreen({ navigation }: Props) {
  const { signUp } = useAppContext();
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [hidePassword, setHidePassword] = React.useState(true);
  const [acceptedTerms, setAcceptedTerms] = React.useState(true);

  const canSubmit = name.trim().length > 0 && email.trim().length > 0 && password.length > 0 && acceptedTerms;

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

  const onTermsPress = async () => {
    const termsUrl = 'https://example.com/terms';
    const canOpen = await Linking.canOpenURL(termsUrl);
    if (canOpen) {
      await Linking.openURL(termsUrl);
      return;
    }

    Alert.alert('Terms & Privacy', 'Unable to open Terms & Privacy link.');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Pressable style={styles.headerRow} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={28} color="#5651B4" />
          <Text style={styles.headerTitle}>Sign Up</Text>
        </Pressable>

        <View style={styles.form}>
          <AuthTextField
            label="Name"
            placeholder="Enter your name"
            value={name}
            onChangeText={setName}
          />
          <AuthTextField
            label="E-mail"
            placeholder="chagenimana@gmail.com"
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

          <Pressable style={styles.agreeRow} onPress={() => setAcceptedTerms(prev => !prev)}>
            <View style={[styles.checkbox, !acceptedTerms && styles.checkboxOff]}>
              {acceptedTerms ? (
                <MaterialCommunityIcons name="check" size={17} color="#FFFFFF" />
              ) : null}
            </View>
            <Text style={styles.agreeText}>
              I agree with{' '}
              <Text style={styles.agreeStrong} onPress={onTermsPress}>
                Terms & Privacy
              </Text>
            </Text>
          </Pressable>

          <Pressable
            style={[styles.primaryButton, !canSubmit && styles.primaryButtonDisabled]}
            disabled={!canSubmit}
            onPress={() => {
              const result = signUp(name.trim(), email.trim(), password);
              if (!result.ok) {
                Alert.alert('Sign Up', result.message ?? 'Unable to create account.');
              }
            }}>
            <Text style={styles.primaryButtonText}>Sign Up</Text>
          </Pressable>

          <View style={styles.dividerRow}>
            <View style={styles.line} />
            <Text style={styles.dividerText}>Or sign up with</Text>
            <View style={styles.line} />
          </View>

          <SocialGoogleButton onPress={onGooglePress} />

          <Pressable
            style={styles.bottomLinkWrap}
            onPress={() => navigation.navigate('SignIn')}>
            <Text style={styles.bottomLinkText}>
              Already have an account? <Text style={styles.bottomStrong}>Sign In</Text>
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
    marginTop: 44,
  },
  agreeRow: {
    marginTop: 4,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 5,
    backgroundColor: '#8790B2',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  checkboxOff: {
    backgroundColor: '#C8CCE0',
  },
  agreeText: {
    color: '#5350B8',
    fontSize: 28 / 2,
    fontWeight: '500',
  },
  agreeStrong: {
    fontWeight: '700',
  },
  primaryButton: {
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
    marginTop: 40,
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
    marginTop: 52,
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
