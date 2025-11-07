import React, { useRef } from 'react';
import { View, TextInput, NativeSyntheticEvent, TextInputKeyPressEventData } from 'react-native';
import OTPInputStyles from './Style';

type Props = {
  code: string[];
  setCode: (val: string[]) => void;
  onComplete?: (otp: string) => void; // Optional added callback for auto-submit
};

const OTPInput = ({ code, setCode, onComplete }: Props) => {
  const inputs = useRef<TextInput[]>([]);
  const [isSubmitted, setIsSubmitted] = React.useState(false);

  React.useEffect(() => {
    if (inputs.current[0]) {
      inputs.current[0].focus();
    }
  }, []);

  // Auto-submit when all fields are filled, only once
  React.useEffect(() => {
    if (onComplete && code.every((d) => d !== '') && !isSubmitted) {
      setIsSubmitted(true);
      onComplete(code.join(''));
    } else if (code.some((d) => d === '')) {
      setIsSubmitted(false);
    }
  }, [code, onComplete, isSubmitted]);

  const handleChange = (value: string, index: number) => {
    if (value.length > 1) {
      const digits = value.split('').slice(0, code.length);
      setCode(digits);
      const lastIndex = digits.findIndex((d) => d === '');
      if (lastIndex === -1) {
        inputs.current[code.length - 1]?.focus();
      } else {
        inputs.current[lastIndex]?.focus();
      }
      return;
    }
    const digits = [...code];
    digits[index] = value;
    setCode(digits);

    if (value && index < code.length - 1) {
      inputs.current[index + 1].focus();
    }
  };

  const handleKeyPress = (
    e: NativeSyntheticEvent<TextInputKeyPressEventData>,
    index: number
  ) => {
    if (e.nativeEvent.key === 'Backspace') {
      if (code[index] === '' && index > 0) {
        inputs.current[index - 1].focus();
        const digits = [...code];
        digits[index - 1] = '';
        setCode(digits);
      }
    }
  };

  return (
    <View style={OTPInputStyles.container}>
      {code.map((digit, i) => (
        <TextInput
          key={i}
          ref={(ref) => {
            inputs.current[i] = ref!;
          }}
          secureTextEntry
          style={OTPInputStyles.box}
          keyboardType='number-pad'
          maxLength={1}
          value={digit}
          onChangeText={(val) => handleChange(val, i)}
          onKeyPress={(val) => handleKeyPress(val, i)}
        />
      ))}
    </View>
  );
};

export default OTPInput;
