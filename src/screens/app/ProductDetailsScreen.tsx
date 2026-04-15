import React from 'react';
import {
  Alert,
  Image,
  Linking,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { AppStackParamList } from '../../navigation/types';
import { useAppContext } from '../../context/AppContext';

type Route = RouteProp<AppStackParamList, 'ProductDetails'>;
type Navigation = StackNavigationProp<AppStackParamList>;

export function ProductDetailsScreen() {
  const route = useRoute<Route>();
  const navigation = useNavigation<Navigation>();
  const { products, toggleFavorite, favorites } = useAppContext();
  const product = products.find(item => item.id === route.params.productId);

  if (!product) {
    return null;
  }

  const isFavorite = favorites.includes(product.id);
  const sellerPhone = '+250788123456';
  const sellerEmail = 'seller@eshop.com';

  const openEmail = async () => {
    const gmailUrl = `googlegmail://co?to=${encodeURIComponent(
      sellerEmail,
    )}&subject=${encodeURIComponent(`About ${product.title}`)}`;
    const mailtoUrl = `mailto:${sellerEmail}?subject=${encodeURIComponent(
      `About ${product.title}`,
    )}`;
    const canOpenGmail = await Linking.canOpenURL(gmailUrl);
    if (canOpenGmail) {
      await Linking.openURL(gmailUrl);
      return;
    }
    await Linking.openURL(mailtoUrl);
  };

  const openPhone = async () => {
    await Linking.openURL(`tel:${sellerPhone}`);
  };

  const onContactSeller = () => {
    Alert.alert('Contact Seller', 'Choose how to contact the seller', [
      { text: 'Call', onPress: openPhone },
      { text: 'Email', onPress: openEmail },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Image source={{ uri: product.image }} style={styles.hero} />
      <Pressable style={styles.back} onPress={() => navigation.goBack()}>
        <Feather name="chevron-left" size={24} color="#5651B4" />
      </Pressable>

      <View style={styles.content}>
        <Text style={styles.title}>{product.title}</Text>
        <Text style={styles.price}>$ {product.price}</Text>
        <Text style={styles.description}>
          {product.description ??
            'Minimal Stand is made of by natural wood. The design that is very simple and minimal.'}
        </Text>

        <View style={styles.actionRow}>
          <Pressable
            style={styles.bookmark}
            onPress={() => toggleFavorite(product.id)}
          >
            <Ionicons
              name={isFavorite ? 'bookmark' : 'bookmark-outline'}
              size={22}
              color="#5651B4"
            />
          </Pressable>
          <Pressable style={styles.cta} onPress={onContactSeller}>
            <Text style={styles.ctaText}>Contact Seller</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F4F4F4' },
  hero: { width: '100%', height: 420, backgroundColor: '#EAEAEA' },
  back: {
    position: 'absolute',
    top: 58,
    left: 22,
    width: 44,
    height: 44,
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    marginTop: -20,
    backgroundColor: '#F4F4F4',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingHorizontal: 24,
    paddingTop: 24,
  },
  title: { fontSize: 56 / 2, fontWeight: '700', color: '#2F2F2F' },
  price: {
    marginTop: 12,
    fontSize: 70 / 2,
    color: '#2F2F2F',
    fontWeight: '700',
  },
  description: {
    marginTop: 20,
    fontSize: 17,
    lineHeight: 28,
    color: '#777777',
  },
  actionRow: {
    marginTop: 'auto',
    marginBottom: 24,
    flexDirection: 'row',
    alignItems: 'center',
  },
  bookmark: {
    width: 58,
    height: 58,
    borderRadius: 10,
    backgroundColor: '#E8E8E8',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  cta: {
    flex: 1,
    height: 58,
    borderRadius: 10,
    backgroundColor: '#5651B4',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaText: { color: '#FFFFFF', fontSize: 39 / 2, fontWeight: '600' },
});
