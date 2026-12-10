export type TipCategory = 'tires' | 'oil' | 'battery' | 'brakes';

export interface Tip {
  id: string;
  category: TipCategory;
  title: string;
  body: string;
}
