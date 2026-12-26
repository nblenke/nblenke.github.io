import Box from '@mui/material/Box'
import Link from '@mui/material/Link'

const spans = {
  small: {column: 1, row: 1},
  wide: {column: 2, row: 1},
  tall: {column: 1, row: 2},
  big: {column: 2, row: 2},
}

function Tile({item, onOpen}) {
  const {title, size, src, href, fit = 'cover', bg = '#1b1b1b'} = item
  return (
    <Link
      href={href ?? src}
      onClick={href ? undefined : (event) => onOpen(event, item)}
      sx={{
        position: 'relative',
        overflow: 'hidden',
        gridColumn: `span ${spans[size].column}`,
        gridRow: `span ${spans[size].row}`,
        borderRadius: '12px',
        background: bg,
        '& img': {transition: 'transform .4s'},
        '&:hover img, &:focus-visible img': {transform: 'scale(1.05)'},
        '&:hover span, &:focus-visible span': {opacity: 1},
      }}
    >
      <Box
        component="img"
        src={src}
        alt={title}
        sx={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: fit,
        }}
      />
      <Box
        component="span"
        aria-hidden="true"
        sx={{
          position: 'absolute',
          inset: 'auto 0 0',
          p: '24px 12px 8px',
          textAlign: 'left',
          background: 'linear-gradient(transparent, rgba(0,0,0,.85))',
          opacity: 0,
          transition: 'opacity .3s',
        }}
      >
        {title}
      </Box>
    </Link>
  )
}

// Square cells: the row height matches the width of one column.
const columns = (count) => ({
  gridTemplateColumns: `repeat(${count}, 1fr)`,
  gridAutoRows: `calc((100cqw - ${(count - 1) * 12}px) / ${count})`,
})

export default function BentoGrid({items, onOpen}) {
  return (
    <Box
      sx={{containerType: 'inline-size', maxWidth: 840, mx: 'auto', mb: '40px'}}
    >
      <Box
        sx={{
          display: 'grid',
          gridAutoFlow: 'row dense',
          gap: '12px',
          ...columns(2),
          '@container (min-width: 340px)': columns(4),
          '@container (min-width: 700px)': columns(6),
        }}
      >
        {items.map((item) => (
          <Tile key={item.title} item={item} onOpen={onOpen} />
        ))}
      </Box>
    </Box>
  )
}
