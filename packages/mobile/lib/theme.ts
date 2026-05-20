export type ThemeKey = 'black' | 'white' | 'red';

export interface Theme {
  bg: string;
  surface: string;
  elevated: string;
  line: string;
  text: {
    primary: string;
    secondary: string;
    tertiary: string;
    ghost: string;
  };
  button: {
    primary: { bg: string; text: string; border: string };
    secondary: { bg: string; text: string; border: string };
    ghost: { bg: string; text: string; border: string };
  };
  sentiment: {
    loved: { bg: string; text: string };
    meh: { bg: string; text: string };
    bounced: { bg: string; text: string };
  };
  statusBar: 'light-content' | 'dark-content';
}

export const themes: Record<ThemeKey, Theme> = {
  black: {
    bg: '#000000',
    surface: '#0C0C0C',
    elevated: '#141414',
    line: '#1C1C1C',
    text: {
      primary: '#F5F2ED',
      secondary: '#555555',
      tertiary: '#333333',
      ghost: '#1E1E1E',
    },
    button: {
      primary: { bg: '#F5F2ED', text: '#000000', border: '#F5F2ED' },
      secondary: { bg: 'transparent', text: '#F5F2ED', border: '#F5F2ED' },
      ghost: { bg: 'transparent', text: '#333333', border: '#1C1C1C' },
    },
    sentiment: {
      loved: { bg: '#0D1A0D', text: '#6DB86D' },
      meh: { bg: '#1A1A08', text: '#B0B060' },
      bounced: { bg: '#1A0808', text: '#C06060' },
    },
    statusBar: 'light-content',
  },
  white: {
    bg: '#F7F4EF',
    surface: '#EDEAE4',
    elevated: '#E4E0D9',
    line: '#D4D0C8',
    text: {
      primary: '#0A0A0A',
      secondary: '#888888',
      tertiary: '#BBBBBB',
      ghost: '#CCCCCC',
    },
    button: {
      primary: { bg: '#0A0A0A', text: '#F7F4EF', border: '#0A0A0A' },
      secondary: { bg: 'transparent', text: '#0A0A0A', border: '#0A0A0A' },
      ghost: { bg: 'transparent', text: '#AAAAAA', border: '#D4D0C8' },
    },
    sentiment: {
      loved: { bg: '#D8EED8', text: '#2A6B2A' },
      meh: { bg: '#EEEED8', text: '#6B6B2A' },
      bounced: { bg: '#EED8D8', text: '#6B2A2A' },
    },
    statusBar: 'dark-content',
  },
  red: {
    bg: '#080000',
    surface: '#100404',
    elevated: '#180808',
    line: '#280A0A',
    text: {
      primary: '#E82020',
      secondary: '#701010',
      tertiary: '#380808',
      ghost: '#200404',
    },
    button: {
      primary: { bg: '#E82020', text: '#080000', border: '#E82020' },
      secondary: { bg: 'transparent', text: '#E82020', border: '#E82020' },
      ghost: { bg: 'transparent', text: '#380808', border: '#280A0A' },
    },
    sentiment: {
      loved: { bg: '#081208', text: '#50A050' },
      meh: { bg: '#141000', text: '#908840' },
      bounced: { bg: '#180404', text: '#E82020' },
    },
    statusBar: 'light-content',
  },
};

export const F = {
  serif: 'EBGaramond_700Bold',
  serifReg: 'EBGaramond_400Regular',
  serifItal: 'EBGaramond_400Regular_Italic',
  mono: 'GeistMono_400Regular',
  monoBold: 'GeistMono_700Bold',
};

export const TS = {
  hero: 96,
  display: 64,
  large: 40,
  title: 24,
  body: 16,
  small: 14,
  label: 11,
  micro: 10,
};

export const GRID = {
  ph: 24,
  pt: 64,
  section: 52,
  gap: 20,
  tight: 12,
};
