import Svg, { Circle, G, Path, Rect } from 'react-native-svg';
import type { TipCategory } from '../../models';
import { colors } from '../../theme/theme';

interface TipIllustrationProps {
  category: TipCategory;
  size?: number;
}

const NAVY = colors.navy;
const ORANGE = colors.service;
const LIGHT = '#E9EDF3';

/** Obraz w drawerze – ilustracja SVG dopasowana do kategorii porady. */
export const TipIllustration = ({ category, size = 72 }: TipIllustrationProps) => (
  <Svg width={size} height={size} viewBox="0 0 72 72">
    <Rect x={0} y={0} width={72} height={72} rx={20} fill={LIGHT} />
    {category === 'tires' && <Tire />}
    {category === 'oil' && <OilCan />}
    {category === 'battery' && <Battery />}
    {category === 'brakes' && <BrakeDisc />}
  </Svg>
);

const Tire = () => (
  <G>
    <Circle cx={36} cy={36} r={24} fill={NAVY} />
    {/* bieżnik */}
    {Array.from({ length: 12 }).map((_, i) => {
      const a = (i * Math.PI) / 6;
      const x1 = 36 + Math.cos(a) * 20;
      const y1 = 36 + Math.sin(a) * 20;
      const x2 = 36 + Math.cos(a) * 24;
      const y2 = 36 + Math.sin(a) * 24;
      return <Path key={i} d={`M${x1} ${y1}L${x2} ${y2}`} stroke={LIGHT} strokeWidth={2.4} strokeLinecap="round" />;
    })}
    <Circle cx={36} cy={36} r={12} fill="#C9D1DC" />
    <Circle cx={36} cy={36} r={4} fill={NAVY} />
    {[0, 1, 2, 3, 4].map((i) => {
      const a = (i * 2 * Math.PI) / 5 - Math.PI / 2;
      return <Circle key={i} cx={36 + Math.cos(a) * 8} cy={36 + Math.sin(a) * 8} r={1.6} fill={NAVY} />;
    })}
    <Path d="M52 14l2 4 4 2-4 2-2 4-2-4-4-2 4-2z" fill={ORANGE} />
  </G>
);

const OilCan = () => (
  <G>
    <Path d="M14 30h30l12-8 4 3-10 15v12a3 3 0 0 1-3 3H17a3 3 0 0 1-3-3z" fill={NAVY} />
    <Rect x={22} y={24} width={12} height={6} rx={2} fill={NAVY} />
    <Rect x={20} y={38} width={18} height={8} rx={2} fill={LIGHT} opacity={0.25} />
    <Path d="M60 34c2 3 3.5 5 3.5 7a3.5 3.5 0 0 1-7 0c0-2 1.5-4 3.5-7z" fill={ORANGE} />
  </G>
);

const Battery = () => (
  <G>
    <Rect x={12} y={24} width={48} height={32} rx={5} fill={NAVY} />
    <Rect x={18} y={18} width={9} height={7} rx={2} fill={NAVY} />
    <Rect x={45} y={18} width={9} height={7} rx={2} fill={NAVY} />
    <Path d="M19 32h7M22.5 28.5v7" stroke={LIGHT} strokeWidth={2.4} strokeLinecap="round" />
    <Path d="M46 32h7" stroke={LIGHT} strokeWidth={2.4} strokeLinecap="round" />
    <Path d="M38 31l-7 11h6l-2 9 8-12h-6z" fill={ORANGE} />
  </G>
);

const BrakeDisc = () => (
  <G>
    <Circle cx={34} cy={38} r={22} fill="#B7C1CF" />
    <Circle cx={34} cy={38} r={9} fill={NAVY} />
    {Array.from({ length: 8 }).map((_, i) => {
      const a = (i * Math.PI) / 4;
      return <Circle key={i} cx={34 + Math.cos(a) * 15} cy={38 + Math.sin(a) * 15} r={1.8} fill={NAVY} opacity={0.6} />;
    })}
    {/* zacisk */}
    <Path d="M44 14a26 26 0 0 1 14 18l-8 3a18 18 0 0 0-10-13z" fill={ORANGE} />
  </G>
);
