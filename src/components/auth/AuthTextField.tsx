import React from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';

type Props = {
  label: string;
  placeholder: string;
  secureTextEntry?: boolean;
  showEye?: boolean;
  eyeOff?: boolean;
  onEyePress?: () => void;
} & TextInputProps;

export function AuthTextField({
  label,
  placeholder,
  secureTextEntry,
  showEye,
  eyeOff,
  onEyePress,
  ...rest
}: Props) {
  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.inputContainer}>
        <TextInput
          placeholder={placeholder}
          placeholderTextColor="#B6B6B6"
          secureTextEntry={secureTextEntry}
          style={styles.input}
          {...rest}
        />
        {showEye ? (
          <Pressable onPress={onEyePress} hitSlop={8}>
            <Feather
              name={eyeOff ? 'eye-off' : 'eye'}
              size={22}
              color="#C2C2C2"
              style={styles.eye}
            />
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 16,
  },
  label: {
    fontSize: 31 / 2,
    color: '#5350B8',
    fontWeight: '500',
    marginBottom: 10,
  },
  inputContainer: {
    height: 58,
    borderWidth: 1,
    borderColor: '#A3ADD3',
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
  },
  input: {
    flex: 1,
    fontSize: 30 / 2,
    color: '#2F2F2F',
    paddingVertical: 0,
  },
  eye: {
    marginLeft: 8,
  },
});
