import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';

type Props = {
  onPress?: () => void;
};

export function SocialGoogleButton({ onPress }: Props) {
  return (
    <Pressable style={styles.googleButton} onPress={onPress}>
      <FontAwesome name="google" size={40} color="#FFFFFF" />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  googleButton: {
    width: 142,
    height: 64,
    borderRadius: 16,
    backgroundColor: '#455066',
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
