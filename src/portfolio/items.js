const image = (name) => `/portfolio/images/${name}.png`

// Tiles are placed in this order, each in the first gap it fits, on a grid of
// six columns (four on phones, two on very narrow screens). `small` is 1x1, `wide` 2x1,
// `tall` 1x2 and `big` 2x2. If a change leaves a hole, reorder or resize.
// Items with `href` are links; the rest open the image in an overlay.
export default [
  {title: 'Abahlon', size: 'big', src: image('abahlon')},
  {title: 'US Teleco', size: 'wide', src: image('usteleco')},
  {title: 'Irithia', size: 'wide', src: image('irithia')},
  {
    title: 'Galactic Endeavor',
    size: 'big',
    src: image('ge'),
    href: '/ge/',
    fit: 'contain',
  },
  {title: 'Document Viewer', size: 'tall', src: image('pcc')},
  {title: 'Electric Forge', size: 'big', src: image('forge')},
  {
    title: 'LabCom',
    size: 'wide',
    src: image('labcom'),
    fit: 'contain',
    bg: '#e2f0fc',
  },
  {title: 'NKS Energy Flyer', size: 'big', src: image('energy')},
  {
    title: "Nate's Shapes",
    size: 'small',
    src: '/shapes/preview.png',
    href: '/shapes/',
  },
  {title: 'Vines', size: 'big', src: image('vines')},
  {title: 'Icons', size: 'small', src: image('icons')},
  {title: 'Townchase Properties', size: 'big', src: image('townchase')},
  {
    title: 'LimeFog',
    size: 'wide',
    src: image('limefog'),
    fit: 'contain',
    bg: 'linear-gradient(90deg, #3f4f9f, #5a6dbd, #3f4f9f)',
  },
  {title: 'Together Now', size: 'big', src: image('together')},
  {title: 'Loop', size: 'wide', src: image('loop')},
  {title: 'Wave', size: 'small', src: image('wave')},
  {
    title: 'HiveMind',
    size: 'wide',
    src: image('hivemind'),
    fit: 'contain',
    bg: '#fff',
  },
  {
    title: 'YouCoin',
    size: 'small',
    src: image('youcoin'),
    fit: 'contain',
    bg: '#fff',
  },
  {title: 'NKS', size: 'tall', src: image('nks')},
  {title: 'Wrench', size: 'tall', src: image('wrench')},
  {title: 'Node Matters', size: 'wide', src: image('nodematters')},
  {title: 'ManifestAI', size: 'wide', src: image('manifestai')},
]
