export interface ColorDef {
  id: string;
  name: string;
  hex: string;
  type: 'warm' | 'cool';
}

export interface MixResult {
  hex: string;
  name: string; // Simplified for this app, usually just "New Color!"
}