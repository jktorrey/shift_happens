import { useState, useEffect } from 'react';

export type DeviceType = 'watch' | 'phone';

interface ResponsiveSizes {
  deviceType: DeviceType;
  containerWidth: string;
  containerHeight: string;
  borderRadius: string;
  borderWidth: string;
  padding: string;
  title: string;
  subtitle: string;
  label: string;
  buttonHeight: string;
  buttonText: string;
  shiftCircleLarge: string;
  shiftCircleSmall: string;
  shiftTextLarge: string;
  shiftTextSmall: string;
  iconSize: number;
  gap: string;
  showLegend: boolean;
  headerMargin: string;
  sectionMargin: string;
  shiftAlignment: string;
}

export const useResponsiveSize = (): ResponsiveSizes => {
  const [deviceType, setDeviceType] = useState<DeviceType>('phone');
  const [showLegend, setShowLegend] = useState<boolean>(true);
  const [viewportHeight, setViewportHeight] = useState<number>(window.innerHeight);

  useEffect(() => {
    const checkDevice = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const minDimension = Math.min(width, height);
      
      // Apple Watch typically has screen width around 184-205px
      // iPhone 16 has width around 393px
      setDeviceType(minDimension < 250 ? 'watch' : 'phone');
      setViewportHeight(height);
      
      // Hide legend on watch or when height is too small (less than 700px)
      setShowLegend(minDimension >= 250 && height >= 700);
    };

    checkDevice();
    window.addEventListener('resize', checkDevice);
    return () => window.removeEventListener('resize', checkDevice);
  }, []);

  if (deviceType === 'watch') {
    return {
      deviceType: 'watch',
      containerWidth: 'w-[200px]',
      containerHeight: 'h-[240px]',
      borderRadius: 'rounded-[40px]',
      borderWidth: 'border-4',
      padding: 'p-3',
      title: 'text-lg',
      subtitle: 'text-xs',
      label: 'text-xs',
      buttonHeight: 'h-8',
      buttonText: 'text-sm',
      shiftCircleLarge: 'w-20 h-20',
      shiftCircleSmall: 'w-10 h-10',
      shiftTextLarge: 'text-xl',
      shiftTextSmall: 'text-xs',
      iconSize: 16,
      gap: 'gap-2',
      showLegend: false,
      headerMargin: 'mb-3',
      sectionMargin: 'mb-2',
      shiftAlignment: 'justify-start',
    };
  }

  // Phone: Adjust spacing based on viewport height
  let headerMargin = 'mb-6';
  let sectionMargin = 'mb-3';
  let gap = 'gap-4';
  let padding = 'p-6';
  let shiftAlignment = 'justify-center';

  if (viewportHeight < 500) {
    // Very small height
    headerMargin = 'mb-2';
    sectionMargin = 'mb-1.5';
    gap = 'gap-2';
    padding = 'p-3';
    shiftAlignment = 'justify-start';
  } else if (viewportHeight < 600) {
    // Small height
    headerMargin = 'mb-3';
    sectionMargin = 'mb-2';
    gap = 'gap-2.5';
    padding = 'p-4';
    shiftAlignment = 'justify-start';
  } else if (viewportHeight < 700) {
    // Medium height
    headerMargin = 'mb-4';
    sectionMargin = 'mb-2.5';
    gap = 'gap-3';
    padding = 'p-5';
    shiftAlignment = 'justify-start';
  }
  // else: Large height - use defaults (mb-6, mb-3, gap-4, p-6, justify-center)

  return {
    deviceType: 'phone',
    containerWidth: 'w-[390px]',
    containerHeight: 'h-[850px]',
    borderRadius: 'rounded-[60px]',
    borderWidth: 'border-8',
    padding,
    title: 'text-2xl',
    subtitle: 'text-base',
    label: 'text-base',
    buttonHeight: 'h-12',
    buttonText: 'text-lg',
    shiftCircleLarge: 'w-32 h-32',
    shiftCircleSmall: 'w-16 h-16',
    shiftTextLarge: 'text-3xl',
    shiftTextSmall: 'text-sm',
    iconSize: 24,
    gap,
    showLegend,
    headerMargin,
    sectionMargin,
    shiftAlignment,
  };
};
