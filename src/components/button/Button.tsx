import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator } from 'react-native';
import buttonStyles from './Style';

type Props = {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
};

const Button = ({ title, onPress, disabled, loading }: Props) => {
  return (
    <TouchableOpacity
      style={[buttonStyles.button, disabled && buttonStyles.disabled]}
      onPress={onPress}
      disabled={disabled || loading}
    >
      {loading ? (
        <ActivityIndicator color='#fff' />
      ) : (
        <Text style={buttonStyles.text}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

export default Button;