import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Paper from '@mui/material/Paper'
import Typography from '@mui/material/Typography'
import Monogram from './Monogram'

const links = [
  ['https://www.linkedin.com/in/nblenke/', 'LinkedIn'],
  ['https://github.com/nblenke', 'GitHub'],
]

export default function ContactCard() {
  return (
    <Paper
      elevation={0}
      sx={{
        display: 'flex',
        flexDirection: {xs: 'column', sm: 'row'},
        alignItems: 'center',
        gap: '32px',
        p: '32px',
        mb: '40px',
        bgcolor: '#1b1b1b',
        border: '1px solid #2a2a2a',
        borderRadius: '12px',
        textAlign: {xs: 'center', sm: 'left'},
      }}
    >
      <Monogram sx={{width: 128, height: 128, flexShrink: 0}} />
      <Box sx={{flex: 1}}>
        <Typography color="text.secondary" sx={{fontSize: 15, lineHeight: 1.6}}>
          I'm a creative Web Designer and Developer specializing in web
          standards with an emphasis on usability, progressive enhancement and
          responsive design. By building efficient and dynamic applications that
          work seamlessly across all devices i aim to provide a rich and
          rewarding user experience.
        </Typography>
        <Box
          sx={{
            display: 'flex',
            gap: '12px',
            mt: '20px',
            justifyContent: 'flex-end',
          }}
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
      </Box>
    </Paper>
  )
}
