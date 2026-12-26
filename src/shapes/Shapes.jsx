import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import Heading from '../shared/Heading'
import Container from '@mui/material/Container'
import Stack from '@mui/material/Stack'

const sites = [
  ['https://www.adobeexchange.com', 'Adobe Exchange'],
  ['https://www.fbrushes.com', 'FBrushes.com'],
  ['https://myphotoshopbrushes.com/', 'Myphotoshopbrushes.com'],
]

const SiteButton = (props) => (
  <Button
    variant="contained"
    sx={{
      bgcolor: '#333',
      color: '#ddd',
      maxWidth: '280px',
      textTransform: 'none',
      '&:hover': {bgcolor: '#444'},
    }}
    {...props}
  />
)

export default function Shapes() {
  return (
    <Container maxWidth="lg" sx={{marginBottom: 20}}>
      <Heading>Nate's Shapes</Heading>
      <Typography sx={{mx: 'auto', mb: '20px'}}>
        A collection of 200 unique Photoshop Shapes gathered from past projects.
      </Typography>
      <Stack sx={{m: 8, alignItems: 'center'}}>
        <SiteButton href="/shapes/nates-shapes.psd" fullWidth>
          Download Photoshop Source (.psd)
        </SiteButton>
      </Stack>
      <Box
        component="img"
        src="/shapes/nates-shapes.png"
        alt="Nate's Shapes"
        sx={{width: '90%', maxWidth: 640, opacity: 0.7}}
      />
    </Container>
  )
}
