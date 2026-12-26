import Box from '@mui/material/Box'

// The favicon's lowercase n, redrawn as vector art so it stays sharp at any size.
export default function Monogram({sx}) {
  return (
    <Box
      component="svg"
      viewBox="0 0 16 16"
      aria-hidden="true"
      sx={{display: 'block', ...sx}}
    >
      <path
        fill="#8d8d8dff"
        d="M3 2h3v1.6C7 2.5 8 2 9.5 2 12 2 13.5 3.500 13.500 6V14h-3V6.5c0-1.200-.6-1.800-1.800-1.800C7.200 4.700 6 5.700 6 7.200V14H3z"
      />
    </Box>
  )
}
