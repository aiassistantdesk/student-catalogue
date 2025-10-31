import React, { useState } from 'react';
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  TouchableOpacityProps,
  Animated,
  View
} from 'react-native';
import { shadows, ShadowSize } from '../../theme/shadows';
import { useColors } from '../../hooks/useColors';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'danger' | 'ghost' | 'success';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends TouchableOpacityProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  fullWidth?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  shadow?: ShadowSize;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  loading = false,
  fullWidth = false,
  icon,
  iconPosition = 'left',
  shadow = 'sm',
  disabled,
  children,
  className = '',
  onPressIn,
  onPressOut,
  ...props
}) => {
  const colors = useColors();
  const [scaleValue] = useState(new Animated.Value(1));

  const handlePressIn = (event: any) => {
    Animated.spring(scaleValue, {
      toValue: 0.95,
      useNativeDriver: true,
      speed: 50,
      bounciness: 4,
    }).start();
    onPressIn?.(event);
  };

  const handlePressOut = (event: any) => {
    Animated.spring(scaleValue, {
      toValue: 1,
      useNativeDriver: true,
      speed: 50,
      bounciness: 4,
    }).start();
    onPressOut?.(event);
  };

  const getVariantClasses = () => {
    switch (variant) {
      case 'primary':
        return 'bg-notion-text-blue dark:bg-notion-darkText-blue';
      case 'secondary':
        return 'bg-notion-text-grey dark:bg-notion-darkText-grey';
      case 'outline':
        return 'bg-transparent border-2 border-notion-text-blue dark:border-notion-darkText-blue';
      case 'danger':
        return 'bg-notion-text-red dark:bg-notion-darkText-red';
      case 'success':
        return 'bg-notion-text-green dark:bg-notion-darkText-green';
      case 'ghost':
        return 'bg-transparent';
      default:
        return 'bg-notion-text-blue dark:bg-notion-darkText-blue';
    }
  };

  const getSizeClasses = () => {
    switch (size) {
      case 'sm':
        return 'px-4 py-2.5 rounded-lg min-h-touch'; // Increased padding for better touch
      case 'md':
        return 'px-5 py-3.5 rounded-xl min-h-touch'; // Increased vertical padding
      case 'lg':
        return 'px-6 py-4 rounded-2xl min-h-touch';
      default:
        return 'px-5 py-3.5 rounded-xl min-h-touch';
    }
  };

  const getTextVariantClasses = () => {
    switch (variant) {
      case 'primary':
      case 'secondary':
      case 'danger':
      case 'success':
        return 'text-white';
      case 'outline':
        return 'text-notion-text-blue dark:text-notion-darkText-blue';
      case 'ghost':
        return 'text-notion-text-default dark:text-notion-darkText-grey';
      default:
        return 'text-white';
    }
  };

  const getTextSizeClasses = () => {
    switch (size) {
      case 'sm':
        return 'text-sm';
      case 'md':
        return 'text-base';
      case 'lg':
        return 'text-lg';
      default:
        return 'text-base';
    }
  };

  const isDisabled = disabled || loading;
  const shadowStyle = shadow !== 'none' ? shadows[shadow] : {};

  return (
    <Animated.View
      style={{
        transform: [{ scale: scaleValue }],
        width: fullWidth ? '100%' : undefined,
      }}
    >
      <TouchableOpacity
        className={`
          ${getVariantClasses()}
          ${getSizeClasses()}
          ${isDisabled ? 'opacity-50' : 'opacity-100'}
          flex-row items-center justify-center
          ${className}
        `}
        style={shadowStyle}
        disabled={isDisabled}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        activeOpacity={0.8}
        {...props}
      >
        {loading ? (
          <ActivityIndicator
            size="small"
            color={variant === 'outline' || variant === 'ghost' ? colors.primary : '#ffffff'}
          />
        ) : (
          <View className="flex-row items-center justify-center">
            {icon && iconPosition === 'left' && (
              <View className="mr-2">{icon}</View>
            )}
            <Text
              className={`
                ${getTextVariantClasses()}
                ${getTextSizeClasses()}
                font-semibold
              `}
            >
              {children}
            </Text>
            {icon && iconPosition === 'right' && (
              <View className="ml-2">{icon}</View>
            )}
          </View>
        )}
      </TouchableOpacity>
    </Animated.View>
  );
};
