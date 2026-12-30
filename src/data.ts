// All the site's content lives here. Edit this file to update the portfolio.

export const profile = {
  name: 'Rashi Jain',
  role: 'Frontend Developer',
  location: 'Mumbai, India',
  experience: '2.5',
  // Photos in public/. The hero one has its background removed (a .png).
  heroPhoto: './rashi.png',
  aboutPhoto: './rashi-smile.jpg',
  email: 'rjrashijain2709@gmail.com',
  mobile: '+91 8435551292',
  linkedin: 'https://www.linkedin.com/in/rjrashi2709/',
  github: 'https://github.com/Rashijain2709',
  instagram: 'https://www.instagram.com/rjrashi_27',
  resume: './Rashi_Jain_Frontend_Developer.pdf', // file in public/
}

export type Job = {
  title: string
  company: string
  dates: string
  place: string
  points: string[]
}

export const jobs: Job[] = [
  {
    title: 'Frontend Developer',
    company: 'Ada Lovelace Technologies',
    dates: 'Sep 2025 – Present',
    place: 'Navi Mumbai',
    points: [
      'Independently developed the ERP portal frontend in React and TypeScript, from authentication to the admin modules.',
      'Built reusable frontend modules for ERP workflows, making them easier to maintain and use.',
      'Integrated REST APIs with TanStack Query, using caching to cut redundant calls.',
      'Delivered a responsive, production-ready application with role-based access control.',
    ],
  },
  {
    title: 'Software Engineer',
    company: 'T72 Endeavours Pvt. Ltd',
    dates: 'Jul 2024 – Jul 2025',
    place: 'Pune',
    points: [
      'Developed and maintained the React UI of a digital payment app: money transfers, bill payments and e-gifts.',
      'Reduced unnecessary re-renders and optimized API calls for faster page loads and smoother interactions.',
      'Led API testing and debugging in Postman for backend integration.',
      'Implemented Redux and Context API so state updates in real time.',
    ],
  },
  {
    title: 'Software Engineer Intern',
    company: 'T72 Endeavours Pvt. Ltd',
    dates: 'Feb 2024 – Jun 2024',
    place: 'Pune',
    points: [
      'Assisted in developing a web-based payment system in React and JavaScript.',
      'Debugged frontend issues to improve user experience and accessibility.',
      'Tested CRUD operations in Postman and validated API request handling.',
    ],
  },
  {
    title: 'Junior Data Engineer',
    company: 'RedBeryl Tech Solutions Pvt. Ltd',
    dates: 'Nov 2023 – Jan 2024',
    place: 'Pune',
    points: [
      'Integrated machine learning algorithms into data processing.',
      'Processed big data with PySpark, Hive and Hadoop.',
    ],
  },
]

// What Rashi can do, and where it was done before.
export const services: { icon: 'screen' | 'card' | 'data' | 'server'; name: string; text: string; proof: string }[] = [
  { icon: 'screen', name: 'Web app interfaces', text: 'Screens in React and TypeScript, from sign-in to admin pages, split into parts a team can reuse.', proof: 'ERP portal, Ada Lovelace Technologies' },
  { icon: 'card', name: 'Payments and online shops', text: 'Money transfers, bill payments, carts and checkout, with clear steps and useful error messages.', proof: 'Payment app at T72 Endeavours, and Retail Rush' },
  { icon: 'data', name: 'APIs and live data', text: 'REST APIs connected with TanStack Query, Redux or Context API, so the screen always shows the latest data.', proof: 'Ada Lovelace Technologies and T72 Endeavours' },
  { icon: 'server', name: 'Full stack projects', text: 'The server too: Node.js, Express and MongoDB, with accounts, roles and tests, put online.', proof: 'Retail Rush and Resource Management' },
]

export type SkillGroup = 'Language' | 'Interface' | 'State & data' | 'Backend' | 'Tools'

export type Skill = { name: string; cap: string; group: SkillGroup; usedIn: string[] }

// `cap` is the short label printed on the 3D key. `usedIn` comes from the resume.
export const skills: Skill[] = [
  { name: 'HTML5', cap: 'HTML5', group: 'Language', usedIn: ['Weblog'] },
  { name: 'CSS3', cap: 'CSS3', group: 'Language', usedIn: ['Movie Watchlist', 'Weblog', 'Edusphere'] },
  { name: 'JavaScript (ES6+)', cap: 'JS', group: 'Language', usedIn: ['T72 Endeavours', 'Retail Rush', 'Movie Watchlist', 'Weblog', 'Edusphere', 'Spotify Clone'] },
  { name: 'TypeScript', cap: 'TS', group: 'Language', usedIn: ['Ada Lovelace Technologies', 'Resource Management', 'Raseed', 'Next Round'] },
  { name: 'SQL', cap: 'SQL', group: 'Language', usedIn: [] },
  { name: 'Git', cap: 'Git', group: 'Tools', usedIn: [] },
  { name: 'React.js', cap: 'React', group: 'Interface', usedIn: ['Ada Lovelace Technologies', 'T72 Endeavours', 'Resource Management', 'Raseed', 'Next Round', 'Retail Rush', 'Movie Watchlist', 'Weblog', 'Edusphere'] },
  { name: 'Next.js', cap: 'Next', group: 'Interface', usedIn: ['Next Round'] },
  { name: 'Tailwind CSS', cap: 'Tailwind', group: 'Interface', usedIn: ['Resource Management', 'Raseed', 'Next Round'] },
  { name: 'Bootstrap', cap: 'Bootstrap', group: 'Interface', usedIn: [] },
  { name: 'Redux', cap: 'Redux', group: 'State & data', usedIn: ['T72 Endeavours', 'Raseed'] },
  { name: 'Context API', cap: 'Context', group: 'State & data', usedIn: ['T72 Endeavours', 'Retail Rush', 'Movie Watchlist'] },
  { name: 'GitHub', cap: 'GitHub', group: 'Tools', usedIn: [] },
  { name: 'Node.js', cap: 'Node', group: 'Backend', usedIn: ['Resource Management', 'Raseed', 'Retail Rush', 'Weblog'] },
  { name: 'Express.js', cap: 'Express', group: 'Backend', usedIn: ['Resource Management', 'Raseed', 'Retail Rush', 'Weblog'] },
  { name: 'MongoDB', cap: 'Mongo', group: 'Backend', usedIn: ['Resource Management', 'Raseed', 'Retail Rush', 'Weblog'] },
  { name: 'TanStack Query', cap: 'Query', group: 'State & data', usedIn: ['Ada Lovelace Technologies'] },
  { name: 'REST API', cap: 'REST', group: 'State & data', usedIn: ['Ada Lovelace Technologies', 'T72 Endeavours', 'Resource Management', 'Raseed', 'Retail Rush', 'Weblog'] },
  { name: 'Postman', cap: 'Postman', group: 'Tools', usedIn: ['T72 Endeavours'] },
]

export type ProjectId = 'raseed' | 'next-round' | 'resources' | 'shopper' | 'movies' | 'weblog' | 'edusphere' | 'spotify'

export type Project = {
  id: ProjectId
  name: string
  kind: string
  dates?: string
  description: string
  stack: string[]
  image?: string // a screenshot in public/projects/
  live?: string // shows a "Visit site" link
  code?: string // shows a "View code" link; the repository must be public
}

export const projects: Project[] = [
  {
    id: 'shopper',
    name: 'Retail Rush',
    image: './projects/shopper.jpg',
    kind: 'Full stack clothes shop',
    dates: 'May 2024 – Dec 2026',
    description:
      'An online clothes shop for India, with prices in rupees. Shoppers create an account, check out with test payments, follow their orders and review what they bought. An admin area manages products, stock and orders.',
    stack: ['React', 'Context API', 'SCSS', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    live: 'https://retail-rush-india.vercel.app/',
    code: 'https://github.com/Rashijain2709/E-Commerce',
  },
  {
    id: 'raseed',
    name: 'Raseed',
    image: './projects/raseed.jpg',
    kind: 'GST invoice maker',
    dates: 'Dec 2026',
    description:
      'Makes GST invoices for Indian businesses. It works out CGST, SGST and IGST, shows the invoice while you type, and downloads it as a PDF with a UPI code to pay. It also finds typing mistakes in a GSTIN and adds up the tax for each month. You can try it without an account, or sign up to keep your invoices on every device.',
    stack: ['React', 'TypeScript', 'Redux Toolkit', 'React Router', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB', 'React PDF', 'Vitest'],
    live: 'https://raseed-gst.vercel.app/',
    code: 'https://github.com/Rashijain2709/raseed',
  },
  {
    id: 'next-round',
    name: 'Next Round',
    image: './projects/next-round.jpg',
    kind: 'Job application tracker',
    dates: 'Dec 2026',
    description:
      'A board for a job search. Drag each application from Applied to Interview to Offer, get reminders to follow up, and see how many applications lead to an interview. It works without an account, and automatic tests check its main parts.',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'dnd kit', 'Vitest'],
    live: 'https://next-round-tracker.vercel.app/',
    code: 'https://github.com/Rashijain2709/next-round',
  },
  {
    id: 'resources',
    name: 'Resource Management',
    image: './projects/resources.jpg',
    kind: 'Team planning app',
    description:
      'Managers assign engineers to projects and see how much capacity each person has left. Engineers sign in to see their own work. Each role has its own access, and two demo accounts let you look around without signing up.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    live: 'https://rashi-resource-management.vercel.app/',
    code: 'https://github.com/Rashijain2709/engineering-resource-management',
  },
  {
    id: 'movies',
    name: 'Movie Watchlist',
    image: './projects/movies.jpg',
    kind: 'Movie search and watchlist',
    dates: 'Aug 2025',
    description:
      'Search for any movie through the OMDb API, open its details, and save it to a personal watchlist. The list is shared across pages with Context API and kept in the browser, so it is still there on the next visit.',
    stack: ['React', 'React Router', 'Context API', 'OMDb API', 'CSS'],
    live: 'https://rashi-movie-watchlist.vercel.app/',
    code: 'https://github.com/Rashijain2709/movie-watchlist',
  },
  {
    id: 'weblog',
    name: 'Weblog',
    kind: 'MERN stack blog',
    dates: 'Sep 2022 – Mar 2023',
    description:
      'A technical blogging site. Readers register, then create, view, update and delete their own posts, with profiles and content stored in MongoDB behind a Node REST API.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'HTML', 'CSS', 'JavaScript'],
  },
  {
    id: 'edusphere',
    name: 'Edusphere',
    image: './projects/edusphere.jpg',
    kind: 'Educational institute website',
    dates: 'Feb 2024 – Mar 2024',
    description:
      'A responsive website for an educational institute, built from React components and hooks with straightforward navigation and hand-written CSS.',
    stack: ['React', 'JavaScript', 'CSS'],
    live: 'https://edusity-seven-theta.vercel.app',
    code: 'https://github.com/Rashijain2709/Edusity',
  },
  {
    id: 'spotify',
    name: 'Spotify Clone',
    kind: 'Music player',
    description: 'A working Spotify clone where people log in and play songs through the Spotify Developer API.',
    stack: ['JavaScript', 'Spotify Developer API'],
    code: 'https://github.com/Rashijain2709/Spotify_Clone_App',
  },
]

export const education = {
  school: 'Teerthanker Mahaveer University',
  degree: 'B.Tech, Computer Science',
  dates: '2019 – 2023',
  score: '82.5%',
}

export const training: { name: string; by: string; dates: string; link?: string }[] = [
  {
    name: 'Java Fullstack Development',
    by: 'QSpiders',
    dates: 'Jun 2023 – Nov 2023',
    link: 'https://drive.google.com/file/d/1PU8AGukaUMtJrtKpfVyGLJeeGH2orSmj/view?usp=drive_link',
  },
  { name: 'Cloud Computing', by: 'NPTEL', dates: 'Aug 2022 – Sep 2022' },
]
