import Typography from '@mui/material/Typography'

const Heading = ({sx, ...props}) => (
  <Typography
    component="h3"
    sx={{
      color: '#666',
      textTransform: 'uppercase',
      fontSize: 16,
      mb: '40px',
      ...sx,
    }}
    {...props}
  />
)

export default Heading
