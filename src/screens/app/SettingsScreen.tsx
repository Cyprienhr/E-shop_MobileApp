import React from 'react';
import { Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import { useAppContext } from '../../context/AppContext';

export function SettingsScreen() {
  const { currentUser } = useAppContext();

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.header}>Settings</Text>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Personal Information</Text>
          <Feather name="edit-2" size={20} color="#8F8F8F" />
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.label}>Name</Text>
          <Text style={styles.value}>{currentUser?.name ?? 'Bruno Pham'}</Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.label}>Email</Text>
          <Text style={styles.value}>
            {currentUser?.email ?? 'bruno203@gmail.com'}
          </Text>
        </View>

        <Text style={styles.helpCenterTitle}>Help Center</Text>

        {['FAQ', 'Contact Us', 'Privacy & Terms'].map(item => (
          <Pressable key={item} style={styles.linkCard}>
            <Text style={styles.linkText}>{item}</Text>
            <Feather name="chevron-right" size={24} color="#5651B4" />
          </Pressable>
        ))}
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
    marginBottom: 30,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  sectionTitle: { fontSize: 41 / 2, color: '#8A8A8A' },
  helpCenterTitle: {
    fontSize: 41 / 2,
    color: '#8A8A8A',
    marginTop: 32,
    marginBottom: 14,
  },
  infoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 4,
    padding: 16,
    marginBottom: 14,
  },
  label: { fontSize: 15, color: '#8A8A8A', marginBottom: 6 },
  value: { fontSize: 20, color: '#5651B4', fontWeight: '500' },
  linkCard: {
    height: 56,
    borderRadius: 4,
    backgroundColor: '#FFFFFF',
    marginBottom: 12,
    paddingHorizontal: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  linkText: { color: '#5651B4', fontSize: 22 / 2, fontWeight: '700' },
});
