import Box from '@mui/material/Box'
import Link from '@mui/material/Link'
import Typography from '@mui/material/Typography'
import PortfolioMosaic from './PortfolioMosaic'

export default function PortfolioBanner() {
  return (
    <Link
      href="/portfolio/"
      sx={{
        display: 'block',
        mb: '40px',
        overflow: 'hidden',
        bgcolor: '#1b1b1b',
        border: '1px solid #2a2a2a',
        borderRadius: '12px',
        transition: 'border-color .3s, transform .3s',
        '&:hover, &:focus-visible': {
          borderColor: '#666',
          transform: 'translateY(-4px)',
        },
      }}
    >
      <Box sx={{height: 218}}>
        <PortfolioMosaic />
      </Box>
      <Box sx={{p: '16px'}}>
        <Typography
          component="h2"
          sx={{fontSize: 18, fontWeight: 700, mb: '6px'}}
        >
          Portfolio
        </Typography>
        <Typography color="text.secondary">
          Selected design and interface work.
        </Typography>
      </Box>
    </Link>
  )
}
