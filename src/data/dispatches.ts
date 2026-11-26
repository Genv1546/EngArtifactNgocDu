export const dispatches = [
  {
    id: 'taking-the-long-way',
    number: '01',
    category: 'The Highlands',
    title: 'Taking the long way',
    description: 'A quiet lesson in letting the trail set the pace.',
    image: '/img/ridge.jpg',
    alt: 'A winding path across tawny grass on a misty mountain ridge',
    paragraphs: [
      'The ridge took longer than it looked on the map. Every time the path crested a rise, another shoulder appeared beyond it. With nowhere else to be, the extra distance felt less like a mistake and more like a small gift.',
      'We stopped where the grass was dry and poured the last of the tea. Below us, cloud moved through the folds of the hills. By the time we started walking again, I’d forgotten how far we had left to go.',
    ],
  },
  {
    id: 'under-the-evergreens',
    number: '02',
    category: 'The Woodland',
    title: 'Under the evergreens',
    description: 'What you notice when the woods ask you to slow down.',
    image: '/img/woods.jpg',
    alt: 'A narrow path through evergreen trees, ferns, and moss',
    paragraphs: [
      'It had rained during the night, and every fern still held a few drops. The woods smelled of wet bark. Our footsteps went quiet as soon as we left the gravel for the soft layer of needles under the trees.',
      'At a bend in the path, we stood still long enough to pick out three sounds: water running somewhere below, a branch rubbing against its neighbor, and a bird we couldn’t see. It was the best part of the walk.',
    ],
  },
] as const
