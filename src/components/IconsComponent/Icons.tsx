import Svg, { Circle, Path, Rect } from 'react-native-svg';
import type { ReminderKind } from '../../models';

interface IconProps {
  size?: number;
  color: string;
}

/** Proste ikony liniowe rysowane w SVG – bez paczek z fontami ikon. */
export const ReminderIcon = ({ kind, size = 22, color }: IconProps & { kind: ReminderKind }) => {
  const common = { stroke: color, strokeWidth: 1.8, fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      {kind === 'inspection' && (
        <>
          <Rect x={5} y={4} width={14} height={17} rx={2.5} {...common} />
          <Path d="M9 4.5h6v2.5H9z" {...common} />
          <Path d="M8.8 13.2l2.2 2.2 4.4-4.6" {...common} />
        </>
      )}
      {kind === 'insurance' && (
        <>
          <Path d="M12 3l7 3v5.5c0 4.3-3 7.7-7 9-4-1.3-7-4.7-7-9V6l7-3z" {...common} />
          <Path d="M9 12l2.2 2.2L15.5 10" {...common} />
        </>
      )}
      {kind === 'oil' && (
        <>
          <Path d="M12 3.5c3 4 5.5 7 5.5 10.2A5.5 5.5 0 0 1 6.5 13.7C6.5 10.5 9 7.5 12 3.5z" {...common} />
          <Path d="M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5" {...common} />
        </>
      )}
      {kind === 'tires' && (
        <>
          <Circle cx={12} cy={12} r={8.5} {...common} />
          <Circle cx={12} cy={12} r={3.5} {...common} />
          <Path d="M12 3.5v5M12 15.5v5M3.5 12h5M15.5 12h5" {...common} />
        </>
      )}
      {kind === 'brakes' && (
        <>
          <Circle cx={12} cy={12} r={7} {...common} />
          <Circle cx={12} cy={12} r={2} {...common} />
          <Path d="M17.5 5.5a9 9 0 0 1 2 6.5" {...common} strokeWidth={3} />
        </>
      )}
    </Svg>
  );
};

export const CheckIcon = ({ size = 18, color }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 24 24">
    <Path d="M5 12.5l4.5 4.5L19 7.5" stroke={color} strokeWidth={2.6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

export const StarIcon = ({ size = 12, color }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 24 24">
    <Path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4L2.8 9.5l6.4-.8z" fill={color} />
  </Svg>
);

export const RefreshIcon = ({ size = 18, color }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 24 24">
    <Path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3" stroke={color} strokeWidth={2} fill="none" strokeLinecap="round" />
    <Path d="M19.5 4.5v4.2h-4.2" stroke={color} strokeWidth={2} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);
