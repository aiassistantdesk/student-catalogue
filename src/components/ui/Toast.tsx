import Toast from 'react-native-toast-message';
import { View, Text } from 'react-native';
import { CheckCircle, XCircle, Info } from 'lucide-react-native';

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
    topOffset: 60,
  });
};

export const toastConfig = {
  success: (props: any) => (
    <View
      style={{
        width: '90%',
        maxWidth: 500,
        backgroundColor: '#ffffff',
        borderRadius: 16,
        padding: 16,
        flexDirection: 'row',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 5,
        borderLeftWidth: 4,
        borderLeftColor: '#10b981',
      }}
    >
      <View
        style={{
          width: 40,
          height: 40,
          borderRadius: 20,
          backgroundColor: '#d1fae5',
          alignItems: 'center',
          justifyContent: 'center',
          marginRight: 12,
        }}
      >
        <CheckCircle size={24} color="#10b981" />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={{ fontSize: 16, fontWeight: '700', color: '#111827', marginBottom: 2 }}>
          {props.text1}
        </Text>
        {props.text2 && (
          <Text style={{ fontSize: 14, color: '#6b7280', lineHeight: 20 }}>
            {props.text2}
          </Text>
        )}
      </View>
    </View>
  ),
  error: (props: any) => (
    <View
      style={{
        width: '90%',
        maxWidth: 500,
        backgroundColor: '#ffffff',
        borderRadius: 16,
        padding: 16,
        flexDirection: 'row',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 5,
        borderLeftWidth: 4,
        borderLeftColor: '#ef4444',
      }}
    >
      <View
        style={{
          width: 40,
          height: 40,
          borderRadius: 20,
          backgroundColor: '#fee2e2',
          alignItems: 'center',
          justifyContent: 'center',
          marginRight: 12,
        }}
      >
        <XCircle size={24} color="#ef4444" />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={{ fontSize: 16, fontWeight: '700', color: '#111827', marginBottom: 2 }}>
          {props.text1}
        </Text>
        {props.text2 && (
          <Text style={{ fontSize: 14, color: '#6b7280', lineHeight: 20 }}>
            {props.text2}
          </Text>
        )}
      </View>
    </View>
  ),
  info: (props: any) => (
    <View
      style={{
        width: '90%',
        maxWidth: 500,
        backgroundColor: '#ffffff',
        borderRadius: 16,
        padding: 16,
        flexDirection: 'row',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 5,
        borderLeftWidth: 4,
        borderLeftColor: '#3b82f6',
      }}
    >
      <View
        style={{
          width: 40,
          height: 40,
          borderRadius: 20,
          backgroundColor: '#dbeafe',
          alignItems: 'center',
          justifyContent: 'center',
          marginRight: 12,
        }}
      >
        <Info size={24} color="#3b82f6" />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={{ fontSize: 16, fontWeight: '700', color: '#111827', marginBottom: 2 }}>
          {props.text1}
        </Text>
        {props.text2 && (
          <Text style={{ fontSize: 14, color: '#6b7280', lineHeight: 20 }}>
            {props.text2}
          </Text>
        )}
      </View>
    </View>
  ),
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
