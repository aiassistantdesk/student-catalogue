import { useState, useEffect } from 'react';
import { Dimensions, ScaledSize } from 'react-native';

interface ResponsiveState {
  isSmallDevice: boolean;  // < 640px (phones)
  isMediumDevice: boolean; // 640px - 1023px (tablets)
  isLargeDevice: boolean;  // >= 1024px (desktops)
  width: number;
  height: number;
  isPortrait: boolean;
  isLandscape: boolean;
}

const BREAKPOINTS = {
  small: 640,
  medium: 1024,
};

const getResponsiveState = (dimensions: ScaledSize): ResponsiveState => {
  const { width, height } = dimensions;
  const isPortrait = height >= width;

  return {
    isSmallDevice: width < BREAKPOINTS.small,
    isMediumDevice: width >= BREAKPOINTS.small && width < BREAKPOINTS.medium,
    isLargeDevice: width >= BREAKPOINTS.medium,
    width,
    height,
    isPortrait,
    isLandscape: !isPortrait,
  };
};

export const useResponsive = (): ResponsiveState => {
  const [responsiveState, setResponsiveState] = useState<ResponsiveState>(
    getResponsiveState(Dimensions.get('window'))
  );

  useEffect(() => {
    const handleDimensionChange = ({ window }: { window: ScaledSize }) => {
      setResponsiveState(getResponsiveState(window));
    };

    const subscription = Dimensions.addEventListener('change', handleDimensionChange);

    return () => {
      subscription?.remove();
    };
  }, []);

  return responsiveState;
};

// Helper function to get number of columns based on screen size
export const useGridColumns = (
  smallColumns: number = 1,
  mediumColumns: number = 2,
  largeColumns: number = 4
): number => {
  const { isSmallDevice, isMediumDevice, isLargeDevice } = useResponsive();

  if (isSmallDevice) return smallColumns;
  if (isMediumDevice) return mediumColumns;
  if (isLargeDevice) return largeColumns;
  return largeColumns;
};
