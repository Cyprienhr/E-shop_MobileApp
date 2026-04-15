import React from 'react';
import {
  FlatList,
  Image,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { categories } from '../../data/mockData';
import { useAppContext } from '../../context/AppContext';
import { AppStackParamList } from '../../navigation/types';

type Navigation = StackNavigationProp<AppStackParamList>;

const categoryIcons: Record<string, string> = {
  Popular: 'star',
  Chair: 'chair-rolling',
  Table: 'table-furniture',
  Armchair: 'sofa',
  Bed: 'bed',
  Lamp: 'lamp-outline',
};

export function HomeScreen() {
  const navigation = useNavigation<Navigation>();
  const { products } = useAppContext();
  const [selectedCategory, setSelectedCategory] = React.useState('Popular');

  const filteredProducts = React.useMemo(() => {
    if (selectedCategory === 'Popular') {
      return products.slice(0, 4);
    }
    return products
      .filter(item => item.category === selectedCategory)
      .slice(0, 4);
  }, [products, selectedCategory]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.topbar}>
          <Pressable style={styles.search}>
            <Feather name="search" size={24} color="#5651B4" />
         </Pressable>
         <Text style={styles.pageTitle}>Find All You Need</Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryRow}
        >
          {categories.map(category => {
            const active = selectedCategory === category;
            return (
              <Pressable
                key={category}
                onPress={() => setSelectedCategory(category)}
                style={styles.categoryItem}
              >
                <View
                  style={[
                    styles.categoryIconWrap,
                    active && styles.categoryIconWrapActive,
                  ]}
                >
                  <MaterialCommunityIcons
                    name={categoryIcons[category]}
                    size={24}
                    color={active ? '#FFFFFF' : '#8F8F8F'}
                  />
                </View>
                <Text
                  style={[
                    styles.categoryText,
                    active && styles.categoryTextActive,
                  ]}
                >
                  {category}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <FlatList
          data={filteredProducts}
          keyExtractor={item => item.id}
          numColumns={2}
          columnWrapperStyle={styles.gridRow}
          contentContainerStyle={styles.gridContent}
          renderItem={({ item }) => (
            <Pressable
              style={styles.card}
              onPress={() =>
                navigation.navigate('ProductDetails', { productId: item.id })
              }
            >
              <Image source={{ uri: item.image }} style={styles.image} />
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.price}>$ {item.price.toFixed(2)}</Text>
            </Pressable>
          )}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { 
    flex: 1,
    backgroundColor: '#F4F4F4' 
  },
  container: { 
    flex: 1, 
    paddingHorizontal: 22, 
    paddingTop: 12,
    
  },
  pageTitle: {
    fontSize: 40 / 2,
    color: '#2F2F2F',
    fontWeight: '700',
    marginBottom: 14,
    alignContent: 'center',
    textAlign: 'center',
  },
  search: { 
    width: 28, 
    marginBottom: 20,
    position: 'absolute',
    left: 0, 
  },
  categoryRow: { gap: 16, paddingBottom: 12 },
  categoryItem: { alignItems: 'center' },
  categoryIconWrap: {
    width: 48,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#ECECEC',
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoryIconWrapActive: { backgroundColor: '#2D2D2D' },
  categoryText: { marginTop: 8, fontSize: 28 / 2, color: '#9A9A9A' },
  categoryTextActive: { color: '#5651B4', fontWeight: '600' },
  gridContent: { paddingTop: 4, paddingBottom: 30 },
  gridRow: { justifyContent: 'space-between' },
  card: { width: '48%', marginBottom: 14 },
  image: {
    width: '100%',
    height: 200,
    borderRadius: 12,
    backgroundColor: '#EAEAEA',
  },
  title: { marginTop: 10, fontSize: 33 / 2, color: '#5A5A5A' },
  price: {
    marginTop: 4,
    fontSize: 38 / 2,
    color: '#2F2F2F',
    fontWeight: '700',
  },
  topbar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
