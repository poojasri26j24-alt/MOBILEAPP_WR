import Svg, { Circle, Defs, LinearGradient as SvgGradient, Path, Rect, Stop } from 'react-native-svg';

export type IllustrationVariant =
  | 'hero-globe'
  | 'world-festivals'
  | 'ancient-civilizations'
  | 'culinary-heritage'
  | 'arts-music';

interface CulturalIllustrationProps {
  variant: IllustrationVariant | string;
  size?: number;
}

export function CulturalIllustration({ variant, size = 56 }: CulturalIllustrationProps) {
  switch (variant) {
    case 'world-festivals':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Defs>
            <SvgGradient id="festGrad" x1="0" y1="0" x2="1" y2="1">
              <Stop offset="0%" stopColor="#F59E0B" />
              <Stop offset="100%" stopColor="#EA580C" />
            </SvgGradient>
          </Defs>
          <Rect x="4" y="4" width="56" height="56" rx="18" fill="url(#festGrad)" />
          {/* Traditional Lantern */}
          <Path d="M32 13V17" stroke="#FEF3C7" strokeWidth="2.5" strokeLinecap="round" />
          <Rect x="22" y="17" width="20" height="24" rx="10" fill="#FFFBEB" fillOpacity="0.22" stroke="#FEF3C7" strokeWidth="2" />
          <Path d="M22 25H42M22 33H42" stroke="#FEF3C7" strokeWidth="1.5" strokeOpacity="0.8" />
          <Circle cx="32" cy="29" r="3.5" fill="#FEF3C7" />
          <Path d="M28 41V46M32 41V49M36 41V46" stroke="#FEF3C7" strokeWidth="2" strokeLinecap="round" />
        </Svg>
      );

    case 'ancient-civilizations':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Defs>
            <SvgGradient id="ancGrad" x1="0" y1="0" x2="1" y2="1">
              <Stop offset="0%" stopColor="#4338CA" />
              <Stop offset="100%" stopColor="#312E81" />
            </SvgGradient>
          </Defs>
          <Rect x="4" y="4" width="56" height="56" rx="18" fill="url(#ancGrad)" />
          {/* Classical Temple & Sun */}
          <Circle cx="44" cy="19" r="4" fill="#FDE68A" />
          <Path d="M18 26L32 17L46 26H18Z" fill="#E0E7FF" fillOpacity="0.25" stroke="#E0E7FF" strokeWidth="2" strokeLinejoin="round" />
          <Path d="M23 26V42M32 26V42M41 26V42" stroke="#E0E7FF" strokeWidth="2.5" strokeLinecap="round" />
          <Path d="M17 44H47" stroke="#E0E7FF" strokeWidth="2.5" strokeLinecap="round" />
        </Svg>
      );

    case 'culinary-heritage':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Defs>
            <SvgGradient id="culGrad" x1="0" y1="0" x2="1" y2="1">
              <Stop offset="0%" stopColor="#10B981" />
              <Stop offset="100%" stopColor="#0F766E" />
            </SvgGradient>
          </Defs>
          <Rect x="4" y="4" width="56" height="56" rx="18" fill="url(#culGrad)" />
          {/* Ceramic Spice Bowl & Steam */}
          <Path d="M25 22C25 19 27 18 27 15M32 21C32 18 34 17 34 14M39 22C39 19 41 18 41 15" stroke="#D1FAE5" strokeWidth="2" strokeLinecap="round" />
          <Path d="M17 29H47C47 38.5 40.3 45 32 45C23.7 45 17 38.5 17 29Z" fill="#ECFDF5" fillOpacity="0.24" stroke="#ECFDF5" strokeWidth="2" strokeLinejoin="round" />
          <Path d="M24 47H40" stroke="#ECFDF5" strokeWidth="2.2" strokeLinecap="round" />
        </Svg>
      );

    case 'arts-music':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Defs>
            <SvgGradient id="artGrad" x1="0" y1="0" x2="1" y2="1">
              <Stop offset="0%" stopColor="#A855F7" />
              <Stop offset="100%" stopColor="#7E22CE" />
            </SvgGradient>
          </Defs>
          <Rect x="4" y="4" width="56" height="56" rx="18" fill="url(#artGrad)" />
          {/* Musical Note & Textile Wave */}
          <Path d="M26 40V21L42 18V36" stroke="#FAF5FF" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
          <Circle cx="22.5" cy="40.5" r="4" fill="#FAF5FF" />
          <Circle cx="38.5" cy="36.5" r="4" fill="#FAF5FF" />
          <Path d="M16 49C21 46 26 51 32 48C38 45 43 50 48 47" stroke="#F3E8FF" strokeWidth="1.8" strokeLinecap="round" strokeOpacity="0.85" />
        </Svg>
      );

    case 'hero-globe':
    default:
      return (
        <Svg width={size} height={size} viewBox="0 0 96 96" fill="none">
          <Circle cx="48" cy="48" r="38" fill="#FFFFFF" fillOpacity="0.12" stroke="#FDE68A" strokeWidth="2" />
          <Path d="M48 10C58 22 58 74 48 86M48 10C38 22 38 74 48 86" stroke="#FFFFFF" strokeOpacity="0.65" strokeWidth="1.8" />
          <Path d="M12 48H84M18 30H78M18 66H78" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="1.6" />
          <Circle cx="69" cy="25" r="4" fill="#FDE68A" />
          <Circle cx="27" cy="64" r="3" fill="#FFFFFF" />
        </Svg>
      );
  }
}
