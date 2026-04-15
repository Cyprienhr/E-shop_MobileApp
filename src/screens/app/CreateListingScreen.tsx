import React from 'react';
import {
  Alert,
  Image,
  Modal,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { launchImageLibrary } from 'react-native-image-picker';
import { AppStackParamList } from '../../navigation/types';
import { categories, Product } from '../../data/mockData';
import { useAppContext } from '../../context/AppContext';

type Navigation = StackNavigationProp<AppStackParamList>;

export function CreateListingScreen() {
  const navigation = useNavigation<Navigation>();
  const { addListing } = useAppContext();
  const [title, setTitle] = React.useState('');
  const [category, setCategory] = React.useState<Product['category']>('Chair');
  const [price, setPrice] = React.useState('');
  const [description, setDescription] = React.useState('');
  const [selectedImage, setSelectedImage] = React.useState<string | null>(null);
  const [categoryModalVisible, setCategoryModalVisible] = React.useState(false);

  const canSubmit = title && category && price && description;

  const onPickImage = async () => {
    const result = await launchImageLibrary({
      mediaType: 'photo',
      quality: 0.9,
      selectionLimit: 1,
    });
    if (result.didCancel) {
      return;
    }
    const uri = result.assets?.[0]?.uri;
    if (uri) {
      setSelectedImage(uri);
    }
  };

  const onSubmit = () => {
    addListing({
      title,
      category,
      price: Number(price),
      description,
      image: selectedImage ?? undefined,
    });
    Alert.alert('Success', 'Listing created.');
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerRow}>
          <Pressable onPress={() => navigation.goBack()}>
            <Feather name="chevron-left" size={24} color="#5651B4" />
          </Pressable>
          <Text style={styles.header}>Create a new listing</Text>
        </View>

        <Text style={styles.label}>Upload photos</Text>
        <View style={styles.photoRow}>
          <Pressable style={styles.photoPlaceholder} onPress={onPickImage}>
            <Feather name="plus-circle" size={36} color="#CBCBCB" />
          </Pressable>
          {selectedImage ? (
            <View style={styles.photoThumbWrap}>
              <Image
                source={{ uri: selectedImage }}
                style={styles.photoThumb}
              />
              <Pressable
                style={styles.removePhotoButton}
                onPress={() => setSelectedImage(null)}
              >
                <Feather
                  name="x-circle"
                  size={22}
                  color="#5651B4"
                  style={styles.removePhoto}
                />
              </Pressable>
            </View>
          ) : null}
        </View>

        <Text style={styles.label}>Title</Text>
        <TextInput
          style={styles.input}
          placeholder="Listing Title"
          placeholderTextColor="#C3C3C3"
          value={title}
          onChangeText={setTitle}
        />

        <Text style={styles.label}>Category</Text>
        <Pressable
          style={styles.input}
          onPress={() => setCategoryModalVisible(true)}
        >
          <Text style={[styles.inputText, !category && styles.placeholder]}>
            {category || 'Select the category'}
          </Text>
          <Feather name="chevron-down" size={22} color="#5651B4" />
        </Pressable>

        <Text style={styles.label}>Price</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter price in USD"
          placeholderTextColor="#C3C3C3"
          keyboardType="numeric"
          value={price}
          onChangeText={setPrice}
        />

        <Text style={styles.label}>Description</Text>
        <TextInput
          style={styles.textarea}
          placeholder="Tell us more..."
          placeholderTextColor="#C3C3C3"
          multiline
          value={description}
          onChangeText={setDescription}
        />

        <Pressable
          style={[styles.submitButton, !canSubmit && styles.disabled]}
          disabled={!canSubmit}
          onPress={onSubmit}
        >
          <Text style={styles.submitText}>Submit</Text>
        </Pressable>
      </ScrollView>

      <Modal
        visible={categoryModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setCategoryModalVisible(false)}
      >
        <Pressable
          style={styles.modalOverlay}
          onPress={() => setCategoryModalVisible(false)}
        >
          <Pressable style={styles.modalContent}>
            <Text style={styles.modalTitle}>Select category</Text>
            <ScrollView showsVerticalScrollIndicator={false}>
              {categories.map(item => (
                <Pressable
                  key={item}
                  style={[
                    styles.modalItem,
                    item === category && styles.modalItemActive,
                  ]}
                  onPress={() => {
                    setCategory(item);
                    setCategoryModalVisible(false);
                  }}
                >
                  <Text
                    style={[
                      styles.modalItemText,
                      item === category && styles.modalItemTextActive,
                    ]}
                  >
                    {item}
                  </Text>
                </Pressable>
              ))}
            </ScrollView>
          </Pressable>
        </Pressable>
      </Modal>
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
    paddingTop: 14 
  },
  scrollContent: { 
    paddingBottom: 20 
  },
  headerRow: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    marginBottom: 16 
  },
  header: {
    flex: 1,
    textAlign: 'center',
    marginRight: 24,
    fontSize: 36 / 2,
    color: '#2F2F2F',
    fontWeight: '700',
  },
  label: { 
    fontSize: 39 / 2, 
    color: '#5651B4', 
    marginBottom: 10 
  },
  photoRow: { 
    flexDirection: 'row', 
    marginBottom: 20, 
    gap: 12 
  },
  photoPlaceholder: {
    width: 90,
    height: 90,
    borderStyle: 'dashed',
    borderWidth: 1,
    borderColor: '#B9B9B9',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  photoThumbWrap: { 
    position: 'relative' 
  },
  photoThumb: {
    width: 90,
    height: 90,
    borderRadius: 2,
    backgroundColor: '#EAEAEA',
  },
  removePhotoButton: { 
    position: 'absolute', 
    right: -10, 
    top: -10 
  },
  removePhoto: {},
  input: {
    height: 58,
    borderWidth: 1,
    borderColor: '#A3ADD3',
    borderRadius: 14,
    marginBottom: 16,
    paddingHorizontal: 14,
    color: '#2F2F2F',
    fontSize: 30 / 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  inputText: { 
    color: '#2F2F2F', 
    fontSize: 30 / 2 
  },
  placeholder: { 
    color: '#C3C3C3' 
  },
  textarea: {
    height: 136,
    borderWidth: 1,
    borderColor: '#A3ADD3',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingTop: 14,
    color: '#2F2F2F',
    fontSize: 30 / 2,
    marginBottom: 18,
    textAlignVertical: 'top',
  },
  submitButton: {
    marginTop: 8,
    marginBottom: 10,
    height: 60,
    borderRadius: 10,
    backgroundColor: '#5651B4',
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabled: { 
    opacity: 0.6 
  },
  submitText: { 
    color: '#FFFFFF', 
    fontSize: 40 / 2, 
    fontWeight: '700' 
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.25)',
    justifyContent: 'center',
    paddingHorizontal: 28,
  },
  modalContent: {
    maxHeight: 340,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    padding: 14,
  },
  modalTitle: {
    fontSize: 18,
    color: '#2F2F2F',
    fontWeight: '700',
    marginBottom: 10,
  },
  modalItem: {
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 10,
    marginBottom: 4,
  },
  modalItemActive: {
    backgroundColor: '#ECEBFF',
  },
  modalItemText: {
    fontSize: 16,
    color: '#5651B4',
  },
  modalItemTextActive: {
    fontWeight: '700',
  },
});
