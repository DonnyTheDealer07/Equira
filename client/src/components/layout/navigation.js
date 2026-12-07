export const learnGroups = [
  {
    label: 'Understanding Horses',
    links: [
      { label: 'Anatomy', path: '/anatomy', description: 'Explore six body systems in an interactive illustration.' },
      { label: 'Behaviour', path: '/behaviour', description: 'Read body language and understand herd behaviour.' },
      { label: 'Coat Colours', path: '/coat-colours', description: 'Identify coat colours, dilutions and white patterns.' },
    ],
  },
  {
    label: 'Knowledge & Care',
    links: [
      { label: 'Horse Care', path: '/care', description: 'Learn about daily care, welfare and veterinary needs.' },
      { label: 'History', path: '/history', description: 'Trace the horse from its early ancestors to the present.' },
      { label: 'Horse Facts', path: '/facts', description: 'Discover sourced facts about horses and their world.' },
    ],
  },
]

const home = { label: 'Home', path: '/', end: true }
const breeds = { label: 'Breeds', path: '/breeds', footerLabel: 'Breed Encyclopedia' }
const compare = { label: 'Compare', path: '/compare', footerLabel: 'Compare Breeds' }
const about = { label: 'About', path: '/about' }
const learn = { label: 'Learn', groups: learnGroups }

export const navigation = [home, breeds, learn, compare, about]
export const learningLinks = learnGroups.flatMap(group => group.links)
export const mobileNavigationQuery = '(max-width: 940px)'
export const footerGroups = [
  { label: 'Explore', links: [home, breeds, compare] },
  { label: 'Learn', links: learningLinks },
  { label: 'EQUIRA', links: [about, { label: 'Photography Credits', path: about.path + '#photography' }] },
]
