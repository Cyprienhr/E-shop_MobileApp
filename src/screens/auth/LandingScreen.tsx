import React from 'react';
import {
  Image,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import { AuthStackParamList } from '../../navigation/types';

type Props = StackScreenProps<AuthStackParamList, 'Landing'>;

export function LandingScreen({ navigation }: Props) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Image
          source={require('../../assets/images/LandingImage.png')}
          style={styles.image}
          resizeMode="contain"
        />

        <View style={styles.titleWrapper}>
          <Text style={styles.titleTop}>You'll Find</Text>
          <Text style={styles.titleMiddle}>All you need</Text>
          <Text style={styles.titleBottom}>Here!</Text>
        </View>

        <Pressable style={styles.primaryButton} onPress={() => navigation.navigate('SignUp')}>
          <Text style={styles.primaryButtonText}>Sign Up</Text>
        </Pressable>

        <Pressable onPress={() => navigation.navigate('SignIn')}>
          <Text style={styles.secondaryLink}>Sign In</Text>
        </Pressable>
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
    paddingHorizontal: 32,
    alignItems: 'center',
    paddingTop: 76,
  },
  image: {
    width: 350,
    height: 250,
  },
  titleWrapper: {
    marginTop: 52,
    alignItems: 'center',
  },
  titleTop: {
    fontSize: 57 / 2,
    lineHeight: 65 / 2,
    color: '#313133',
    fontWeight: '700',
  },
  titleMiddle: {
    fontSize: 57 / 2,
    lineHeight: 65 / 2,
    color: '#F3982F',
    fontWeight: '700',
    textDecorationLine: 'underline',
    marginTop: 2,
  },
  titleBottom: {
    fontSize: 57 / 2,
    lineHeight: 65 / 2,
    color: '#313133',
    fontWeight: '700',
    marginTop: 2,
  },
  primaryButton: {
    marginTop: 72,
    width: '100%',
    height: 58,
    borderRadius: 10,
    backgroundColor: '#5651B4',
    justifyContent: 'center',
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 37 / 2,
    fontWeight: '700',
  },
  secondaryLink: {
    marginTop: 34,
    fontSize: 35 / 2,
    color: '#5651B4',
    fontWeight: '700',
  },
});
