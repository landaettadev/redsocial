import { Text, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Colors, Spacing, BorderRadius, Typography } from '@/constants/theme';

interface ButtonProps {
  label: string;
  onPress?: () => void;
  variant?: 'filled' | 'outlined' | 'text';
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
}

export function Button({
  label,
  onPress,
  variant = 'filled',
  disabled,
  loading,
  fullWidth,
}: ButtonProps) {
  const getButtonStyle = () => {
    const buttonStyles: any[] = [styles.button];
    if (fullWidth) buttonStyles.push(styles.fullWidth);
    if (disabled) buttonStyles.push(styles.disabled);

    switch (variant) {
      case 'outlined':
        buttonStyles.push(styles.outlined);
        break;
      case 'text':
        buttonStyles.push(styles.text);
        break;
      default:
        buttonStyles.push(styles.filled);
    }

    return buttonStyles;
  };

  const getTextStyle = () => {
    const textStyles: any[] = [styles.buttonText];
    if (disabled) textStyles.push(styles.disabledText);

    switch (variant) {
      case 'outlined':
        textStyles.push(styles.outlinedText);
        break;
      case 'text':
        textStyles.push(styles.textText);
        break;
      default:
        textStyles.push(styles.filledText);
    }

    return textStyles;
  };

  return (
    <TouchableOpacity
      style={getButtonStyle()}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.7}
    >
      {loading ? (
        <ActivityIndicator color={variant === 'filled' ? Colors.surface : Colors.accent} />
      ) : (
        <Text style={getTextStyle()}>{label}</Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 44,
  },
  fullWidth: {
    width: '100%',
  },
  filled: {
    backgroundColor: Colors.accent,
  },
  outlined: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: Colors.accent,
  },
  text: {
    backgroundColor: 'transparent',
  },
  disabled: {
    backgroundColor: Colors.border,
    borderColor: Colors.border,
  },
  buttonText: {
    ...Typography.bodyBold,
  },
  filledText: {
    color: Colors.surface,
  },
  outlinedText: {
    color: Colors.accent,
  },
  textText: {
    color: Colors.accent,
  },
  disabledText: {
    color: Colors.secondaryText,
  },
});
