import Box from '@mui/material/Box'
import Link from '@mui/material/Link'
import DotWaves from './DotWaves'

const siteName = window.location.hostname.includes('github')
  ? 'nblenke.github.io'
  : 'nathan.blenke.com'

export default function Layout({children}) {
  return (
    <Box sx={{textAlign: 'center', p: 1}}>
      {/* <DotWaves /> */}
      <Box component="header" sx={{mt: '20px', mb: '30px'}}>
        <Link href="/" sx={{font: "700 32px/1.4 'Roboto', sans-serif"}}>
          {siteName}
        </Link>
      </Box>
      <main>{children}</main>
    </Box>
  )
}
