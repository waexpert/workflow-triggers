// import { deepmerge } from '@mui/utils';
// import { createTheme, alpha } from '@mui/material/styles';
// import { cardActionAreaClasses } from '@mui/material/CardActionArea';

// const referenceTheme = createTheme();

// export const primaryMainColor = '#0059F7';
// export const primaryLightColor = '#4286FF';
// export const primaryDarkColor = '#001F52';

// export const defaultTheme = createTheme({
//   palette: {
//     primary: {
//       main: primaryMainColor,
//       light: primaryLightColor,
//       dark: primaryDarkColor,
//       contrastText: '#fff',
//     },
//     divider: 'rgba(194, 194, 194, .2)',
//     common: {
//       black: '#1D1D1D',
//       white: '#fff',
//     },
//     text: {
//       primary: '#001F52',
//       secondary: '#5C5C5C',
//       disabled: '#C2C2C2',
//     },
//     error: {
//       main: '#F44336',
//       light: '#F88078',
//       dark: '#E31B0C',
//       contrastText: '#fff',
//     },
//     success: {
//       main: '#4CAF50',
//       light: '#7BC67E',
//       dark: '#3B873E',
//       contrastText: '#fff',
//     },
//     warning: {
//       main: '#ED6C02',
//       light: '#FFB547',
//       dark: '#C77700',
//       contrastText: 'rgba(0, 0, 0, 0.87)',
//     },
//     secondary: {
//       main: '#F50057',
//       light: '#FF4081',
//       dark: '#C51162',
//       contrastText: '#fff',
//     },
//     info: {
//       main: '#6B6F8D',
//       light: '#CED0E4',
//       dark: '#484B6C',
//       contrastText: '#fff',
//     },
//     background: {
//       paper: '#fff',
//       default: '#FAFAFA',
//     },
//     footer: {
//       main: '#FFFFFF',
//       text: '#001F52',
//     },
//   },
//   shape: {
//     borderRadius: 4,
//   },
//   typography: {
//     fontFamily: [
//       'Inter',
//       '"Segoe UI"',
//       'Roboto',
//       '"Helvetica Neue"',
//       'Arial',
//       'sans-serif',
//     ].join(','),
//     h1: {
//       fontSize: referenceTheme.typography.pxToRem(72),
//       lineHeight: 1.11,
//       fontWeight: 700,
//       [referenceTheme.breakpoints.down('sm')]: {
//         fontSize: referenceTheme.typography.pxToRem(48),
//       },
//     },
//     h2: {
//       fontSize: referenceTheme.typography.pxToRem(48),
//       lineHeight: 1.16,
//       fontWeight: 700,
//       [referenceTheme.breakpoints.down('sm')]: {
//         fontSize: referenceTheme.typography.pxToRem(24),
//       },
//     },
//     h3: {
//       fontSize: referenceTheme.typography.pxToRem(32),
//       lineHeight: 1.16,
//       fontWeight: 700,
//       [referenceTheme.breakpoints.down('sm')]: {
//         fontSize: referenceTheme.typography.pxToRem(24),
//       },
//     },
//     h4: {
//       fontSize: referenceTheme.typography.pxToRem(32),
//       lineHeight: 1.3,
//       fontWeight: 700,
//       [referenceTheme.breakpoints.down('sm')]: {
//         fontSize: referenceTheme.typography.pxToRem(16),
//       },
//     },
//     h5: {
//       fontSize: referenceTheme.typography.pxToRem(24),
//       lineHeight: 1.3,
//       fontWeight: 400,
//       [referenceTheme.breakpoints.down('sm')]: {
//         fontSize: referenceTheme.typography.pxToRem(16),
//       },
//     },
//     h6: {
//       fontSize: referenceTheme.typography.pxToRem(20),
//       lineHeight: 1.2,
//       fontWeight: 500,
//       [referenceTheme.breakpoints.down('sm')]: {
//         fontSize: referenceTheme.typography.pxToRem(20),
//       },
//     },
//     subtitle1: {
//       fontSize: referenceTheme.typography.pxToRem(14),
//       lineHeight: 1.71,
//       fontWeight: 400,
//       [referenceTheme.breakpoints.down('sm')]: {
//         fontSize: referenceTheme.typography.pxToRem(14),
//       },
//       textTransform: 'uppercase',
//     },
//     subtitle2: {
//       fontSize: referenceTheme.typography.pxToRem(14),
//       lineHeight: 1.14,
//       fontWeight: 400,
//       [referenceTheme.breakpoints.down('sm')]: {
//         fontSize: referenceTheme.typography.pxToRem(14),
//       },
//     },
//     body1: {
//       fontSize: referenceTheme.typography.pxToRem(16),
//       lineHeight: 1.5,
//       fontWeight: 400,
//       [referenceTheme.breakpoints.down('sm')]: {
//         fontSize: referenceTheme.typography.pxToRem(16),
//       },
//     },
//     body2: {
//       fontSize: referenceTheme.typography.pxToRem(16),
//       lineHeight: 1.5,
//       fontWeight: 700,
//       [referenceTheme.breakpoints.down('sm')]: {
//         fontSize: referenceTheme.typography.pxToRem(16),
//       },
//     },
//     button: {
//       fontSize: referenceTheme.typography.pxToRem(16),
//       fontWeight: 700,
//       [referenceTheme.breakpoints.down('sm')]: {
//         fontSize: referenceTheme.typography.pxToRem(16),
//       },
//     },
//     stepApp: {
//       fontSize: referenceTheme.typography.pxToRem(13),
//       color: '#5C5C5C',
//     },
//   },
//   components: {
//     MuiAppBar: {
//       styleOverrides: {
//         root: ({ theme }) => ({
//           background: theme.palette.primary.dark,
//           zIndex: theme.zIndex.drawer + 1,
//         }),
//       },
//       defaultProps: {
//         elevation: 2,
//       },
//     },
//     MuiBackdrop: {
//       styleOverrides: {
//         root: {
//           background: 'rgba(0, 8, 20, 0.64)',
//         },
//         invisible: {
//           background: 'transparent',
//         },
//       },
//     },
//     MuiButton: {
//       styleOverrides: {
//         root: {
//           textTransform: 'none',
//         },
//         sizeLarge: {
//           padding: '14px 22px',
//         },
//         sizeMedium: {
//           padding: '10px 16px',
//         },
//         sizeSmall: {
//           padding: '6px 10px',
//         },
//       },
//     },
//     MuiCardActionArea: {
//       styleOverrides: {
//         root: ({ theme }) => ({
//           borderRadius: theme.shape.borderRadius,
//           [`& .${cardActionAreaClasses.focusHighlight}`]: {
//             background: 'unset',
//             border: `1px solid ${alpha(theme.palette.primary.light, 1)}`,
//           },
//           [`&:hover .${cardActionAreaClasses.focusHighlight}`]: {
//             opacity: 1,
//           },
//         }),
//       },
//     },
//     MuiChip: {
//       variants: [
//         {
//           props: { variant: 'stepType' },
//           style: ({ theme }) => ({
//             color: '#001F52',
//             fontSize: theme.typography.pxToRem(12),
//             border: '1px solid',
//             borderColor: alpha(theme.palette.primary.main, 0.3),
//             bgcolor: alpha(
//               theme.palette.primary.main,
//               theme.palette.action.selectedOpacity,
//             ),
//           }),
//         },
//       ],
//     },
//     MuiContainer: {
//       defaultProps: {
//         maxWidth: 'xl',
//       },
//     },
//     MuiCssBaseline: {
//       styleOverrides: {
//         html: {
//           scrollBehavior: 'smooth',
//         },
//         a: {
//           textDecoration: 'none',
//         },
//         '#root': {
//           minHeight: '100vh',
//           display: 'flex',
//           flexDirection: 'column',
//         },
//       },
//     },
//     MuiDialog: {
//       styleOverrides: {
//         paperWidthSm: ({ theme }) => ({
//           margin: theme.spacing(4, 3),
//           width: `calc(100% - ${theme.spacing(6)})`,
//         }),
//       },
//     },
//     MuiDialogContent: {
//       styleOverrides: {
//         root: ({ theme }) => ({
//           '&&': {
//             paddingTop: theme.spacing(2),
//           },
//         }),
//       },
//     },
//     MuiDialogActions: {
//       styleOverrides: {
//         root: ({ theme }) => ({
//           '&&': {
//             paddingRight: theme.spacing(3),
//           },
//         }),
//       },
//     },
//     MuiDialogTitle: {
//       styleOverrides: {
//         root: ({ theme }) => ({
//           paddingTop: theme.spacing(3),
//         }),
//       },
//     },
//     MuiUseMediaQuery: {
//       defaultProps: {
//         noSsr: true,
//       },
//     },
//     MuiTab: {
//       styleOverrides: {
//         root: ({ theme }) => ({
//           [theme.breakpoints.up('sm')]: {
//             padding: theme.spacing(1.5, 3),
//           },
//         }),
//       },
//     },
//     MuiToolbar: {
//       styleOverrides: {
//         root: ({ theme }) => ({
//           '@media all': {
//             paddingRight: theme.spacing(1.5),
//           },
//         }),
//       },
//     },
//     MuiAlert: {
//       styleOverrides: {
//         root: ({ theme }) => ({
//           fontWeight: theme.typography.fontWeightRegular,
//         }),
//       },
//     },
//     MuiAlertTitle: {
//       styleOverrides: {
//         root: ({ theme }) => ({
//           fontWeight: theme.typography.fontWeightBold,
//         }),
//       },
//     },
//   },
// });

// export const mationTheme = createTheme(
//   deepmerge(defaultTheme, {
//     palette: {
//       primary: {
//         main: '#2962FF',
//         light: '#448AFF',
//         dark: '#2962FF',
//         contrastText: '#fff',
//       },
//     },
//     components: {
//       MuiAppBar: {
//         styleOverrides: {
//           root: ({ theme }) => ({
//             zIndex: theme.zIndex.drawer + 1,
//           }),
//         },
//       },
//     },
//   }),
// );

// export default defaultTheme;


import { deepmerge } from '@mui/utils';
import { createTheme, alpha } from '@mui/material/styles';
import { cardActionAreaClasses } from '@mui/material/CardActionArea';

const referenceTheme = createTheme();

// ─── Design tokens from Tailwind / globals.css ───────────────────────────────
export const primaryMainColor  = '#4285B4';   // --primary
export const primaryLightColor = '#6aadd4';   // lightened variant
export const primaryDarkColor  = '#2c5f82';   // darkened variant

// Text colour used across the Tailwind system: rgb(44, 62, 80)
const textPrimary   = 'rgb(44, 62, 80)';
const textSecondary = '#8c8c8c';              // --muted-foreground  oklch(0.556 0 0)
const textDisabled  = '#e8e8e8';              // --border            oklch(0.922 0 0)

// Converted oklch tokens → hex/rgb for MUI compatibility
const colorBackground       = '#ffffff';      // oklch(1 0 0)        --background
const colorForeground       = '#1a1a1a';      // oklch(0.145 0 0)    --foreground
const colorCard             = '#ffffff';      // oklch(1 0 0)        --card
const colorPrimaryFg        = '#fafafa';      // oklch(0.985 0 0)    --primary-foreground
const colorSecondary        = '#f5f5f5';      // oklch(0.97 0 0)     --secondary
const colorSecondaryFg      = '#2e2e2e';      // oklch(0.205 0 0)    --secondary-foreground
const colorMuted            = '#f5f5f5';      // oklch(0.97 0 0)     --muted
const colorBorder           = '#e8e8e8';      // oklch(0.922 0 0)    --border
const colorInput            = '#e8e8e8';      // oklch(0.922 0 0)    --input
const colorRing             = '#b3b3b3';      // oklch(0.708 0 0)    --ring
const colorSidebar          = '#fafafa';      // oklch(0.985 0 0)    --sidebar
const colorDestructive      = '#d9534f';      // oklch(0.577 0.245 27.325) --destructive

// ─── Default theme ────────────────────────────────────────────────────────────
export const defaultTheme = createTheme({
  palette: {
    primary: {
      main:          primaryMainColor,
      light:         primaryLightColor,
      dark:          primaryDarkColor,
      contrastText:  colorPrimaryFg,             // --primary-foreground
    },
    divider: 'rgba(194, 194, 194, .2)',
    common: {
      black: '#1D1D1D',
      white: '#fff',
    },
    text: {
      primary:   textPrimary,                  // rgb(44, 62, 80) — matches body
      secondary: textSecondary,
      disabled:  textDisabled,
    },
    error: {
      main:         colorDestructive,             // --destructive
      light:        '#F88078',
      dark:         '#E31B0C',
      contrastText: '#fff',
    },
    success: {
      main:         '#4CAF50',
      light:        '#7BC67E',
      dark:         '#3B873E',
      contrastText: '#fff',
    },
    warning: {
      main:         '#ED6C02',
      light:        '#FFB547',
      dark:         '#C77700',
      contrastText: 'rgba(0, 0, 0, 0.87)',
    },
    secondary: {
      main:         colorSecondary,               // --secondary
      light:        colorPrimaryFg,
      dark:         colorBorder,
      contrastText: colorSecondaryFg,             // --secondary-foreground
    },
    info: {
      main:         textSecondary,                // --muted-foreground
      light:        colorMuted,                   // --muted
      dark:         colorSecondaryFg,
      contrastText: '#fff',
    },
    background: {
      paper:   colorCard,                        // --card / --background
      default: colorSidebar,                     // --sidebar (near-white)
    },
    footer: {
      main: '#FFFFFF',
      text: textPrimary,
    },
  },

  shape: {
    // Tailwind --radius: 0.625rem = 10px
    borderRadius: 10,
  },

  typography: {
    fontFamily: [
      'Inter',
      '"Segoe UI"',
      'Roboto',
      '"Helvetica Neue"',
      'Arial',
      'sans-serif',
    ].join(','),
    h1: {
      fontSize: referenceTheme.typography.pxToRem(72),
      lineHeight: 1.11,
      fontWeight: 700,
      color: textPrimary,
      [referenceTheme.breakpoints.down('sm')]: {
        fontSize: referenceTheme.typography.pxToRem(48),
      },
    },
    h2: {
      fontSize: referenceTheme.typography.pxToRem(48),
      lineHeight: 1.16,
      fontWeight: 700,
      color: textPrimary,
      [referenceTheme.breakpoints.down('sm')]: {
        fontSize: referenceTheme.typography.pxToRem(24),
      },
    },
    h3: {
      fontSize: referenceTheme.typography.pxToRem(32),
      lineHeight: 1.16,
      fontWeight: 500,
      color: textPrimary,
      [referenceTheme.breakpoints.down('sm')]: {
        fontSize: referenceTheme.typography.pxToRem(24),
      },
    },
    h4: {
      fontSize: referenceTheme.typography.pxToRem(32),
      lineHeight: 1.3,
      fontWeight: 700,
      color: textPrimary,
      [referenceTheme.breakpoints.down('sm')]: {
        fontSize: referenceTheme.typography.pxToRem(16),
      },
    },
    h5: {
      fontSize: referenceTheme.typography.pxToRem(24),
      lineHeight: 1.3,
      fontWeight: 400,
      color: textPrimary,
      [referenceTheme.breakpoints.down('sm')]: {
        fontSize: referenceTheme.typography.pxToRem(16),
      },
    },
    h6: {
      fontSize: referenceTheme.typography.pxToRem(20),
      lineHeight: 1.2,
      fontWeight: 500,
      color: textPrimary,
      [referenceTheme.breakpoints.down('sm')]: {
        fontSize: referenceTheme.typography.pxToRem(20),
      },
    },
    subtitle1: {
      fontSize: referenceTheme.typography.pxToRem(14),
      lineHeight: 1.71,
      fontWeight: 400,
      textTransform: 'uppercase',
      [referenceTheme.breakpoints.down('sm')]: {
        fontSize: referenceTheme.typography.pxToRem(14),
      },
    },
    subtitle2: {
      fontSize: referenceTheme.typography.pxToRem(14),
      lineHeight: 1.14,
      fontWeight: 400,
      [referenceTheme.breakpoints.down('sm')]: {
        fontSize: referenceTheme.typography.pxToRem(14),
      },
    },
    body1: {
      fontSize: referenceTheme.typography.pxToRem(16),
      lineHeight: 1.5,
      fontWeight: 400,
      [referenceTheme.breakpoints.down('sm')]: {
        fontSize: referenceTheme.typography.pxToRem(16),
      },
    },
    body2: {
      fontSize: referenceTheme.typography.pxToRem(16),
      lineHeight: 1.5,
      fontWeight: 700,
      [referenceTheme.breakpoints.down('sm')]: {
        fontSize: referenceTheme.typography.pxToRem(16),
      },
    },
    button: {
      fontSize: referenceTheme.typography.pxToRem(16),
      fontWeight: 700,
      [referenceTheme.breakpoints.down('sm')]: {
        fontSize: referenceTheme.typography.pxToRem(16),
      },
    },
    stepApp: {
      fontSize: referenceTheme.typography.pxToRem(13),
      color: textSecondary,
    },
  },

  components: {
    MuiAppBar: {
      styleOverrides: {
        root: ({ theme }) => ({
          // Use primary dark to stay consistent with --primary system
          background: theme.palette.primary.dark,
          zIndex: theme.zIndex.drawer + 1,
        }),
      },
      defaultProps: {
        elevation: 2,
      },
    },
    MuiBackdrop: {
      styleOverrides: {
        root: {
          background: 'rgba(0, 8, 20, 0.64)',
        },
        invisible: {
          background: 'transparent',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          // Inherit border-radius from theme.shape (10px → ~0.625rem)
          borderRadius: 10,
        },
        sizeLarge: {
          padding: '14px 22px',
        },
        sizeMedium: {
          padding: '10px 16px',
        },
        sizeSmall: {
          padding: '6px 10px',
        },
      },
    },
    MuiCardActionArea: {
      styleOverrides: {
        root: ({ theme }) => ({
          borderRadius: theme.shape.borderRadius,
          [`& .${cardActionAreaClasses.focusHighlight}`]: {
            background: 'unset',
            border: `1px solid ${alpha(theme.palette.primary.light, 1)}`,
          },
          [`&:hover .${cardActionAreaClasses.focusHighlight}`]: {
            opacity: 1,
          },
        }),
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          // --card background, matching Tailwind card token
          backgroundColor: colorCard,
          color: textPrimary,
          borderRadius: 10,
        },
      },
    },
    MuiChip: {
      variants: [
        {
          props: { variant: 'stepType' },
          style: ({ theme }) => ({
            color: textPrimary,
            fontSize: theme.typography.pxToRem(12),
            border: '1px solid',
            borderColor: alpha(theme.palette.primary.main, 0.3),
            bgcolor: alpha(
              theme.palette.primary.main,
              theme.palette.action.selectedOpacity,
            ),
          }),
        },
      ],
    },
    MuiContainer: {
      defaultProps: {
        maxWidth: 'xl',
      },
      styleOverrides: {
        root: {
          // Mirror the Tailwind px-40 (10rem) body padding
          // paddingLeft:  '10rem',
          // paddingRight: '10rem',
        },
      },
    },
    MuiCssBaseline: {
      styleOverrides: {
        html: {
          scrollBehavior: 'smooth',
        },
        body: {
          // Match globals.css body styles exactly
          paddingLeft:  '10rem',
          paddingRight: '10rem',
          color:        textPrimary,
          backgroundColor: colorBackground,  // --background
        },
        'p, span, div, li, h1, h2, h3, h4, h5, h6, label': {
          color: 'inherit',
        },
        a: {
          textDecoration: 'none',
          color: primaryMainColor,
        },
        '#root': {
          minHeight:     '100vh',
          display:       'flex',
          flexDirection: 'column',
        },
        // Match Tailwind * { border-color: --border }
        '*': {
          borderColor:  colorBorder,                       // --border
          outlineColor: 'rgba(179, 179, 179, 0.5)',        // --ring / 50%
        },
        'h3':{
          fontWeight:'medium'
        }
      },
    },
    MuiDivider: {
      styleOverrides: {
        root: {
          // --border token
          borderColor: colorBorder,
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          // --input token
          '& .MuiOutlinedInput-notchedOutline': {
            borderColor: colorInput,
          },
          borderRadius: 10,
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paperWidthSm: ({ theme }) => ({
          margin: theme.spacing(4, 3),
          width: `calc(100% - ${theme.spacing(6)})`,
          borderRadius: theme.shape.borderRadius,
        }),
      },
    },
    MuiDialogContent: {
      styleOverrides: {
        root: ({ theme }) => ({
          '&&': {
            paddingTop: theme.spacing(2),
          },
        }),
      },
    },
    MuiDialogActions: {
      styleOverrides: {
        root: ({ theme }) => ({
          '&&': {
            paddingRight: theme.spacing(3),
          },
        }),
      },
    },
    MuiDialogTitle: {
      styleOverrides: {
        root: ({ theme }) => ({
          paddingTop: theme.spacing(3),
          color: textPrimary,
        }),
      },
    },
    MuiUseMediaQuery: {
      defaultProps: {
        noSsr: true,
      },
    },
    MuiTab: {
      styleOverrides: {
        root: ({ theme }) => ({
          color: textSecondary,
          '&.Mui-selected': {
            color: primaryMainColor,
          },
          [theme.breakpoints.up('sm')]: {
            padding: theme.spacing(1.5, 3),
          },
        }),
      },
    },
    MuiToolbar: {
      styleOverrides: {
        root: ({ theme }) => ({
          '@media all': {
            paddingRight: theme.spacing(1.5),
          },
        }),
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: ({ theme }) => ({
          fontWeight: theme.typography.fontWeightRegular,
          borderRadius: theme.shape.borderRadius,
        }),
      },
    },
    MuiAlertTitle: {
      styleOverrides: {
        root: ({ theme }) => ({
          fontWeight: theme.typography.fontWeightBold,
        }),
      },
    },
    MuiPopover: {
      styleOverrides: {
        paper: {
          // --popover token
          backgroundColor: colorCard,
        },
      },
    },
  },
});

// ─── Mation variant (keeps its own primary, inherits everything else) ─────────
export const mationTheme = createTheme(
  deepmerge(defaultTheme, {
    palette: {
      primary: {
        main:         '#2962FF',
        light:        '#448AFF',
        dark:         '#2962FF',
        contrastText: '#fff',
      },
    },
    components: {
      MuiAppBar: {
        styleOverrides: {
          root: ({ theme }) => ({
            zIndex: theme.zIndex.drawer + 1,
          }),
        },
      },
    },
  }),
);

export default defaultTheme;