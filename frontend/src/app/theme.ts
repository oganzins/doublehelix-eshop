import type { PaletteOptions } from '@mui/material/styles';
import type { PaletteColorOptions, PaletteMode } from '@mui/material';
import { createTheme, responsiveFontSizes } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface CustomPalette {
    surface: PaletteColorOptions;
    accentText: PaletteColorOptions;
    accentSurface: PaletteColorOptions;
    accentBackground: PaletteColorOptions;
    dark: PaletteColorOptions;
    light: PaletteColorOptions;
  }

  interface Palette extends CustomPalette {}

  interface PaletteOptions extends CustomPalette {}
}

declare module '@mui/material/AppBar' {
  interface AppBarPropsColorOverrides {
    surface: true;
  }
}

declare module '@mui/material/styles' {
  interface TypographyVariants {
    title: React.CSSProperties;
    description: React.CSSProperties;
    key: React.CSSProperties;
    value: React.CSSProperties;
  }

  interface TypographyVariantsOptions {
    title?: React.CSSProperties;
    description?: React.CSSProperties;
    key: React.CSSProperties;
    value: React.CSSProperties;
  }
}

declare module '@mui/material/Typography' {
  interface TypographyPropsVariantOverrides {
    title: true;
    description: true;
    key: true;
    value: true;
  }
}

const paletteLight: PaletteOptions = {
  mode: 'light',
  primary: { main: '#008a00', contrastText: '#fff', light: '#cdf1af' },
  secondary: { main: '#4d575d', contrastText: '#fff' },
  error: { main: '#d93636', contrastText: '#fff' },
  warning: { main: '#ffc107' },
  success: { main: '#4dbd74' },
  info: { main: '#63c2de' },
  surface: { main: '#fff' },
  accentBackground: { main: '#fff', contrastText: '#dadada' },
  accentSurface: { main: '#edeeee', contrastText: '#2f353a' },
  accentText: { main: '#f3f2ef' },
  dark: { main: '#2f353a', contrastText: '#e4e7ea' },
  light: { main: '#e4e7ea', contrastText: '#2f353a' },
  background: { default: '#f7f7f7', paper: '#fff' },
};

const paletteDark: PaletteOptions = {
  ...paletteLight,
  mode: 'dark',
  primary: { main: '#e1e1e1' },
  accentBackground: { main: '#3d3d3d', contrastText: '#525d6b' },
  background: { default: '#1f1f1f', paper: '#3d3d3d' },
  surface: { main: '#1f1f1f' },
};

export const getTheme = (mode?: PaletteMode) => {
  let t = createTheme({
    palette: mode === 'dark' ? paletteDark : paletteLight,
    shape: {
      borderRadius: 8,
    },
    components: {
      MuiAppBar: {
        defaultProps: {
          elevation: 0,
        },
        styleOverrides: {
          root: {
            backgroundColor: '#ffffff',
            color: '#1a1a1a',
            borderBottom: '1px solid rgba(0, 0, 0, 0.12)',
          },
        },
      },
      MuiButton: {
        defaultProps: {
          disableElevation: true,
        },
        styleOverrides: {
          outlinedPrimary: {
            color: '#4d575d',
            borderColor: 'rgba(77, 87, 93, 0.5)',
            '&:hover': {
              borderColor: '#4d575d',
              backgroundColor: 'rgba(77, 87, 93, 0.04)',
            },
          },
          textPrimary: {
            color: '#4d575d',
          },
        },
      },
      MuiTypography: {
        defaultProps: {
          variantMapping: {
            title: 'span',
          },
        },
      },
    },
    typography: {
      fontFamily: `"Inter", "Helvetica", "Arial", sans-serif`,
      button: {
        textTransform: 'none',
      },
      title: {
        fontSize: 16,
        fontWeight: 600,
      },
      description: {
        fontSize: 16,
        fontWeight: 300,
      },
      key: {
        fontSize: 14,
        fontWeight: 600,
      },
      value: {
        fontSize: 14,
        fontWeight: 300,
      },
    },
  });

  t = responsiveFontSizes(t);

  t.typography.title = {
    ...t.typography.title,
    [t.breakpoints.up('sm')]: {
      fontSize: '1.2rem',
    },
  };

  t.typography.h5 = {
    ...t.typography.h5,
    fontSize: '14px',
    [t.breakpoints.up('sm')]: {
      fontSize: '14px',
    },
    [t.breakpoints.up('md')]: {
      fontSize: '16px',
    },
    [t.breakpoints.up('lg')]: {
      fontSize: '18px',
    },
  };

  t.typography.description = {
    ...t.typography.description,
    color: t.palette.text.secondary,
    [t.breakpoints.up('sm')]: {
      fontSize: '1rem',
    },
  };

  return t;
};

const theme = getTheme();
export default theme;
