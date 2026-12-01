import { createTheme } from '@mui/material/styles';

export const headingFont = '"Noto Serif KR", "Nanum Myeongjo", "AppleMyungjo", "Batang", serif';

const heading = { fontFamily: headingFont, fontWeight: 400, lineHeight: 1.35 };

const theme = createTheme({
  palette: {
    primary: { main: '#18232F', contrastText: '#FFFFFF' },
    secondary: { main: '#C7B9A5', contrastText: '#18232F' },
    background: { default: '#FFFFFF', paper: '#FFFFFF' },
    warmGray: '#F3F3F1',
    text: { primary: '#30343A', secondary: '#62676E' },
  },
  typography: {
    fontFamily: '"Pretendard", system-ui, -apple-system, "Segoe UI", "Malgun Gothic", sans-serif',
    h1: heading,
    h2: heading,
    h3: heading,
    h4: heading,
    body1: { lineHeight: 1.6 },
    body2: { lineHeight: 1.6 },
    button: { textTransform: 'none', letterSpacing: '0.04em' },
  },
  shape: { borderRadius: 2 },
  spacing: 8,
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: { root: { minHeight: 48, paddingLeft: 24, paddingRight: 24 } },
    },
    MuiIconButton: { styleOverrides: { root: { minWidth: 44, minHeight: 44 } } },
    MuiChip: { styleOverrides: { clickable: { height: 44, borderRadius: 22 } } },
  },
});

export default theme;
