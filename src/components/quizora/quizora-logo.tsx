import Svg, { Circle, Defs, LinearGradient as SvgGradient, Path, Rect, Stop } from 'react-native-svg';

interface QuizoraLogoProps {
  size?: number;
}

export function QuizoraLogo({ size = 76 }: QuizoraLogoProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 80 80" fill="none">
      <Defs>
        <SvgGradient id="quizoraLogoBg" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0%" stopColor="#1E1B4B" />
          <Stop offset="55%" stopColor="#3730A3" />
          <Stop offset="100%" stopColor="#D97706" />
        </SvgGradient>
      </Defs>
      <Rect x="4" y="4" width="72" height="72" rx="22" fill="url(#quizoraLogoBg)" />
      {/* Outer cultural ring */}
      <Circle cx="40" cy="40" r="22" stroke="#FEF3C7" strokeOpacity="0.45" strokeWidth="1.8" />
      {/* Stylized Q / Compass */}
      <Circle cx="39" cy="39" r="14" stroke="#FFFFFF" strokeWidth="3.5" />
      <Path
        d="M46 46L56 56"
        stroke="#FDE68A"
        strokeWidth="4"
        strokeLinecap="round"
      />
      {/* North star spark */}
      <Path
        d="M39 29L41.2 36.8L49 39L41.2 41.2L39 49L36.8 41.2L29 39L36.8 36.8L39 29Z"
        fill="#FDE68A"
      />
    </Svg>
  );
}
