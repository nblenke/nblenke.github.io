import Box from '@mui/material/Box'
import Button from '@mui/material/Button'

const links = [
  ['https://www.linkedin.com/in/nblenke/', 'LinkedIn'],
  ['https://github.com/nblenke', 'GitHub'],
]

export default function SocialLinks() {
  return (
    <Box
      sx={{display: 'flex', justifyContent: 'center', gap: '12px', mb: '40px'}}
    >
      {links.map(([href, name]) => (
        <Button
          key={href}
          href={href}
          variant="outlined"
          color="inherit"
          sx={{textTransform: 'none'}}
        >
          {name}
        </Button>
      ))}
    </Box>
  )
}
