import Toast from 'react-native-toast-message';
import { View, Text, TouchableOpacity } from 'react-native';
import { CheckCircle, XCircle, Info, X } from 'lucide-react-native';
import { NotionColors } from '../../constants/Colors';
import { useTheme } from '../../contexts/ThemeContext';

export type ToastType = 'success' | 'error' | 'info';

interface ShowToastParams {
  type: ToastType;
  title: string;
  message?: string;
  duration?: number;
}

export const showToast = ({
  type,
  title,
  message,
  duration = 3000,
}: ShowToastParams) => {
  Toast.show({
    type,
    text1: title,
    text2: message,
    visibilityTime: duration,
    position: 'top',
    topOffset: 70,
  });
};

// Create toast component with theme awareness
const ToastComponent = ({ type, props }: { type: ToastType; props: any }) => {
  const { isDark } = useTheme();
  const colors = isDark ? NotionColors.dark : NotionColors.light;

  const config = {
    success: {
      icon: CheckCircle,
      iconColor: colors.text.green,
      iconBg: colors.bg.green,
    },
    error: {
      icon: XCircle,
      iconColor: colors.text.red,
      iconBg: colors.bg.red,
    },
    info: {
      icon: Info,
      iconColor: colors.text.blue,
      iconBg: colors.bg.blue,
    },
  };

  const { icon: Icon, iconColor, iconBg } = config[type];

  const handleClose = () => {
    Toast.hide();
  };

  return (
    <View
      style={{
        width: '90%',
        maxWidth: 320,
        backgroundColor: isDark ? '#2F3438' : '#FFFFFF',
        borderRadius: 12,
        padding: 16,
        flexDirection: 'row',
        alignItems: 'flex-start',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: isDark ? 0.3 : 0.1,
        shadowRadius: 8,
        elevation: 4,
      }}
    >
      <View
        style={{
          width: 32,
          height: 32,
          borderRadius: 8,
          backgroundColor: iconBg,
          alignItems: 'center',
          justifyContent: 'center',
          marginRight: 12,
          flexShrink: 0,
        }}
      >
        <Icon size={20} color={iconColor} strokeWidth={2.5} />
      </View>
      <View style={{ flex: 1, paddingTop: 1 }}>
        <Text
          style={{
            fontSize: 15,
            fontWeight: '600',
            color: colors.text.default || colors.text.grey,
            marginBottom: 3,
          }}
        >
          {props.text1}
        </Text>
        {props.text2 && (
          <Text
            style={{
              fontSize: 13,
              color: colors.text.grey,
              lineHeight: 18,
            }}
          >
            {props.text2}
          </Text>
        )}
      </View>
      <TouchableOpacity
        onPress={handleClose}
        style={{
          width: 32,
          height: 32,
          alignItems: 'center',
          justifyContent: 'center',
          marginLeft: 8,
          borderRadius: 6,
          flexShrink: 0,
        }}
        activeOpacity={0.7}
      >
        <X size={16} color={colors.text.grey} strokeWidth={2} />
      </TouchableOpacity>
    </View>
  );
};

export const toastConfig = {
  success: (props: any) => <ToastComponent type="success" props={props} />,
  error: (props: any) => <ToastComponent type="error" props={props} />,
  info: (props: any) => <ToastComponent type="info" props={props} />,
};

// Helper functions for common toast types
export const toast = {
  success: (title: string, message?: string) =>
    showToast({ type: 'success', title, message }),
  error: (title: string, message?: string) =>
    showToast({ type: 'error', title, message }),
  info: (title: string, message?: string) =>
    showToast({ type: 'info', title, message }),
};
