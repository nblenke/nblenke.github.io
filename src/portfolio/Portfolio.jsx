import {useState} from 'react'
import Box from '@mui/material/Box'
import Modal from '@mui/material/Modal'
import Heading from '../shared/Heading'
import BentoGrid from './BentoGrid'
import items from './items'
import Container from '@mui/material/Container'

export default function Portfolio() {
  const [preview, setPreview] = useState(null)

  const open = (event, image) => {
    // Let ctrl/cmd/shift-click open the image in a new tab or window.
    if (event.metaKey || event.ctrlKey || event.shiftKey) return
    event.preventDefault()
    setPreview(image)
  }

  return (
    <Container maxWidth="md">
      <Heading>Portfolio</Heading>
      <BentoGrid items={items} onOpen={open} />

      <Modal
        open={preview !== null}
        onClose={() => setPreview(null)}
        slotProps={{backdrop: {sx: {bgcolor: 'rgba(0, 0, 0, 0.9)'}}}}
      >
        <Box
          onClick={() => setPreview(null)}
          sx={{height: '100%', overflow: 'auto', p: '5%', outline: 'none'}}
        >
          {preview && (
            <Box
              component="img"
              src={preview.src}
              alt={preview.title}
              sx={{
                display: 'block',
                m: 'auto',
                width: '100%',
                maxWidth: 640,
                borderRadius: '2px',
              }}
            />
          )}
        </Box>
      </Modal>
    </Container>
  )
}
