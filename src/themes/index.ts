import { Theme, ThemeType } from '../types';
import { digitalTheme } from './digital';
import { normalTheme } from './normal';
import { halloweenTheme } from './halloween';

export const themes: Record<ThemeType, Theme> = {
  digital: digitalTheme,
  normal: normalTheme,
  halloween: halloweenTheme
};

export { digitalTheme, normalTheme, halloweenTheme };
