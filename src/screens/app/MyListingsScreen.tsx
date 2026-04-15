import React from 'react';
import {
  FlatList,
  Image,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import { useAppContext } from '../../context/AppContext';

function Separator() {
  return <View style={styles.separator} />;
}

export function MyListingsScreen() {
  const { myListingIds, products, deleteListing } = useAppContext();
  const items = products.filter(item => myListingIds.includes(item.id));

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.header}>My Listings</Text>
        <FlatList
          data={items}
          keyExtractor={item => item.id}
          ItemSeparatorComponent={Separator}
          renderItem={({ item }) => (
            <View style={styles.row}>
              <Image source={{ uri: item.image }} style={styles.image} />
              <View style={styles.info}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.price}>$ {item.price.toFixed(2)}</Text>
              </View>
              <Pressable onPress={() => deleteListing(item.id)}>
                <Feather name="trash-2" size={24} color="#2F2F2F" />
              </Pressable>
            </View>
          )}
        />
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
  separator: { height: 1, backgroundColor: '#E1E1E1', marginVertical: 12 },
  row: { flexDirection: 'row', alignItems: 'center' },
  image: {
    width: 100,
    height: 100,
    borderRadius: 12,
    backgroundColor: '#EAEAEA',
  },
  info: { flex: 1, marginLeft: 16 },
  title: { fontSize: 36 / 2, color: '#555555', marginBottom: 6 },
  price: { fontSize: 42 / 2, color: '#2F2F2F', fontWeight: '700' },
});
