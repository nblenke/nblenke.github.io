import ReactDOM from 'react-dom/client'
import CssBaseline from '@mui/material/CssBaseline'
import {ThemeProvider, createTheme} from '@mui/material/styles'
import Layout from './Layout'

const theme = createTheme({
  palette: {
    mode: 'dark',
    background: {default: '#111'},
    text: {primary: '#ddd', secondary: '#bbb'},
  },
  typography: {
    fontFamily: 'sans-serif',
    body1: {fontSize: 14, lineHeight: 1.4},
  },
  components: {
    MuiLink: {defaultProps: {color: 'inherit', underline: 'none'}},
  },
})

export default function render(page) {
  ReactDOM.createRoot(document.getElementById('root')).render(
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Layout>{page}</Layout>
    </ThemeProvider>
  )
}
