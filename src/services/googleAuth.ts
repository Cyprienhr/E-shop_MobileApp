import {
  GoogleSignin,
  statusCodes,
} from '@react-native-google-signin/google-signin';

const WEB_CLIENT_ID = '729165208801-ad3r05vgkuj00isqh3blma95rk83p8so.apps.googleusercontent.com';

type GoogleAuthFailureReason =
  | 'cancelled'
  | 'in_progress'
  | 'play_services_not_available'
  | 'config_missing'
  | 'failed';

export function configureGoogleAuth() {
  GoogleSignin.configure({
    webClientId: WEB_CLIENT_ID,
  });
}

export async function signInWithGoogle() {
  if (!WEB_CLIENT_ID || WEB_CLIENT_ID.includes('YOUR_WEB_CLIENT_ID')) {
    return {
      ok: false as const,
      reason: 'config_missing' as GoogleAuthFailureReason,
      errorMessage:
        'Please set your Google web client id in src/services/googleAuth.ts',
    };
  }

  try {
    await GoogleSignin.hasPlayServices();
    const userInfo = await GoogleSignin.signIn();
    return { ok: true, userInfo };
  } catch (error: any) {
    if (error?.code === statusCodes.SIGN_IN_CANCELLED) {
      return { ok: false as const, reason: 'cancelled' as GoogleAuthFailureReason };
    }
    if (error?.code === statusCodes.IN_PROGRESS) {
      return { ok: false as const, reason: 'in_progress' as GoogleAuthFailureReason };
    }
    if (error?.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
      return {
        ok: false as const,
        reason: 'play_services_not_available' as GoogleAuthFailureReason,
      };
    }
    return {
      ok: false as const,
      reason: 'failed' as GoogleAuthFailureReason,
      errorCode: error?.code,
      errorMessage: error?.message,
    };
  }
}
