import Toast from 'react-native-toast-message';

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
    <Toast.BaseToast
      {...props}
      style={{ borderLeftColor: '#10b981', borderLeftWidth: 6 }}
      contentContainerStyle={{ paddingHorizontal: 15 }}
      text1Style={{
        fontSize: 16,
        fontWeight: '600',
      }}
      text2Style={{
        fontSize: 14,
      }}
    />
  ),
  error: (props: any) => (
    <Toast.ErrorToast
      {...props}
      style={{ borderLeftColor: '#ef4444', borderLeftWidth: 6 }}
      contentContainerStyle={{ paddingHorizontal: 15 }}
      text1Style={{
        fontSize: 16,
        fontWeight: '600',
      }}
      text2Style={{
        fontSize: 14,
      }}
    />
  ),
  info: (props: any) => (
    <Toast.BaseToast
      {...props}
      style={{ borderLeftColor: '#3b82f6', borderLeftWidth: 6 }}
      contentContainerStyle={{ paddingHorizontal: 15 }}
      text1Style={{
        fontSize: 16,
        fontWeight: '600',
      }}
      text2Style={{
        fontSize: 14,
      }}
    />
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
