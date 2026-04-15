import React from 'react';
import { Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { AppStackParamList } from '../../navigation/types';
import { useAppContext } from '../../context/AppContext';

type Navigation = StackNavigationProp<AppStackParamList>;

export function ProfileScreen() {
  const navigation = useNavigation<Navigation>();
  const { currentUser, signOut } = useAppContext();

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.header}>Profile</Text>
        <Pressable style={styles.logoutIcon} onPress={signOut}>
          <Feather name="log-out" size={20} color="#5651B4" />
        </Pressable>

        <Text style={styles.name}>
          {currentUser?.name ?? 'Elina Hovakimyan'}
        </Text>
        <Text style={styles.email}>
          {currentUser?.email ?? 'hello@gmail.com'}
        </Text>

        <Pressable
          style={styles.card}
          onPress={() => navigation.navigate('MyListings')}
        >
          <View>
            <Text style={styles.cardTitle}>My Listings</Text>
            <Text style={styles.cardSub}>Already have 10 listing</Text>
          </View>
          <Feather name="chevron-right" size={24} color="#5651B4" />
        </Pressable>

        <Pressable
          style={styles.card}
          onPress={() => navigation.navigate('Settings')}
        >
          <View>
            <Text style={styles.cardTitle}>Settings</Text>
            <Text style={styles.cardSub}>Account, FAQ, Contact</Text>
          </View>
          <Feather name="chevron-right" size={24} color="#5651B4" />
        </Pressable>

        <Pressable
          style={styles.primaryButton}
          onPress={() => navigation.navigate('CreateListing')}
        >
          <Text style={styles.primaryButtonText}>Add a new listing</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F4F4F4' },
  container: { flex: 1, paddingHorizontal: 22, paddingTop: 18 },
  header: {
    textAlign: 'center',
    fontSize: 34 / 2,
    fontWeight: '700',
    color: '#2F2F2F',
    marginBottom: 20,
  },
  logoutIcon: { position: 'absolute', right: 22, top: 20 },
  name: { fontSize: 47 / 2, fontWeight: '700', color: '#2F2F2F', marginTop: 8 },
  email: { fontSize: 15, color: '#8A8A8A', marginTop: 8, marginBottom: 28 },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 2,
    paddingHorizontal: 18,
    height: 82,
    marginBottom: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardTitle: { fontSize: 45 / 2, color: '#5651B4', fontWeight: '700' },
  cardSub: { marginTop: 6, fontSize: 15, color: '#8A8A8A' },
  primaryButton: {
    marginTop: 'auto',
    marginBottom: 22,
    height: 60,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#5651B4',
  },
  primaryButtonText: { color: '#FFFFFF', fontSize: 40 / 2, fontWeight: '700' },
});
