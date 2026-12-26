import {overlay} from './shared/overlay'
import Box from '@mui/material/Box'

// A miniature of the portfolio's bento grid: [image, columns, rows] on 4 x 3.
const tiles = [
  ['pcc', 2, 2],
  ['abahlon', 1, 1],
  ['youcoin', 1, 1],
  ['wrench', 1, 1],
  ['wave', 1, 1],
  ['loop', 2, 1],
  ['forge', 2, 1],
]

export default function PortfolioMosaic() {
  return (
    <Box
      sx={{
        position: 'relative',
        '&::after': overlay,
        width: '100%',
        height: '100%',
        minHeight: 0,
        p: '6px',
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gridTemplateRows: 'repeat(3, minmax(0, 1fr))',
        gap: '6px',
      }}
    >
      {tiles.map(([name, columns, rows]) => (
        <Box
          key={name}
          component="img"
          src={`/portfolio/images/${name}.png`}
          alt=""
          sx={{
            gridColumn: `span ${columns}`,
            gridRow: `span ${rows}`,
            width: '100%',
            height: '100%',
            minHeight: 0,
            objectFit: 'cover',
            borderRadius: '4px',
          }}
        />
      ))}
    </Box>
  )
}
