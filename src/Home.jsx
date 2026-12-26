import Box from '@mui/material/Box'
import Link from '@mui/material/Link'
import Typography from '@mui/material/Typography'
import SocialLinks from './SocialLinks'
import PortfolioBanner from './PortfolioBanner'
import Heading from './shared/Heading'
import {overlay} from './shared/overlay'
import Container from '@mui/material/Container'

// A tile shows its `image`; without one, its name on `color`.
const projects = [
  {
    href: '/ge/',
    name: 'Galactic Endeavor',
    image: '/portfolio/images/ge.png',
    dim: true,
    text: 'An interstellar strategy game in the browser.',
  },
  {
    href: '/shapes/',
    name: "Nate's Shapes",
    image: '/shapes/preview.png',
    dim: true,
    text: '200 unique Photoshop Shapes gathered from past projects.',
  },
  {
    href: '/bigword/',
    name: 'Big Word',
    mark: '“',
    dim: true,
    color: '#000',
    text: 'An experiment to find the most common word in the current top news headlines.',
  },
]

function Project({href, name, image, color, text, dim, mark}) {
  return (
    <Link
      href={href}
      sx={{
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
      <Box
        sx={{
          // On phones, match the portfolio banner's art (220px less its border).
          height: {xs: 218, sm: 'auto'},
          aspectRatio: {sm: '4 / 3'},
          bgcolor: color,
          display: 'grid',
          placeItems: 'center',
          position: 'relative',
          // Keep oversized art from stretching the box past its set shape.
          minHeight: 0,
          overflow: 'hidden',
          ...(dim && {'&::after': overlay}),
        }}
      >
        {mark ? (
          <Typography
            aria-hidden="true"
            sx={{
              font: '240px/1 Georgia, "Times New Roman", serif',
              // A quote mark sits high in its line box; nudge it to the middle.
              transform: 'translateY(0.15em)',
              color: '#fff',
            }}
          >
            {mark}
          </Typography>
        ) : image ? (
          <Box
            component="img"
            src={image}
            alt=""
            sx={{
              gridArea: '1 / 1',
              width: '100%',
              height: '100%',
              minHeight: 0,
              objectFit: 'cover',
            }}
          />
        ) : (
          <Typography
            aria-hidden="true"
            sx={{font: "900 30px/1.1 'Roboto', sans-serif", px: '12px'}}
          >
            {name}
          </Typography>
        )}
      </Box>
      <Box sx={{p: '16px'}}>
        <Typography
          component="h3"
          sx={{fontSize: 18, fontWeight: 700, mb: '6px'}}
        >
          {name}
        </Typography>
        <Typography color="text.secondary">{text}</Typography>
      </Box>
    </Link>
  )
}

export default function Home() {
  return (
    <Container maxWidth="md" sx={{mb: 20}}>
      {/* <SocialLinks /> */}
      <PortfolioBanner />
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
          gap: '16px',
        }}
      >
        {projects.map((project) => (
          <Project key={project.href} {...project} />
        ))}
      </Box>
    </Container>
  )
}
