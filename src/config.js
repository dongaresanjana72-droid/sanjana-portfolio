// ---- EDIT THIS FILE: everything personal lives here. Empty values are hidden, never shown as dummy links. ----
export const config = {
  name: 'Sanjana',
  email: '',        // e.g. 'you@example.com'
  linkedin: '',     // full URL
  github: '',       // full URL (or leave empty and set githubUser)
  githubUser: '',   // e.g. 'sanjana-dev'  -> enables the live GitHub section
  whatsapp: '',     // digits with country code, e.g. '919876543210'
  formEndpoint: '', // Formspree/Getform URL; if empty the form opens your email app
  resumeUrl: '/resume.pdf' // put your file at public/resume.pdf
}

export const projects = [
  { id: 'html-with-sana', title: 'HTML With Sana', sub: 'Learn HTML by playing',
    text: 'An interactive HTML learning game featuring lessons, missions, quizzes, Firebase Authentication and Firestore integration.',
    tags: ['HTML', 'JavaScript', 'Firebase Auth', 'Firestore'], github: '', live: '', screenshot: '' },
  { id: 'smart-city', title: 'Smart City Complaint Assistant', sub: 'Digital complaint management',
    text: 'A smart digital complaint management project.', tags: [], github: '', live: '', screenshot: '' },
  { id: 'react-apps', title: 'React Web Applications', sub: 'Interactive front ends',
    text: 'Interactive web applications built using React.js.', tags: ['React.js'], github: '', live: '', screenshot: '' },
  { id: 'iot-air', title: 'IoT Air Quality Monitoring System', sub: 'Environmental monitoring',
    text: 'An IoT-based project for monitoring air quality and environmental parameters.', tags: ['IoT'], github: '', live: '', screenshot: '' }
]

export const skillGroups = [
  { id: 'fe', name: 'Frontend Development', pos: [22, 28], items: [
    { n: 'HTML5', pos: [7, 12], d: 'Semantic markup that structures every page.' },
    { n: 'CSS3', pos: [30, 7], d: 'Layout, animation and responsive styling.' },
    { n: 'JavaScript', pos: [6, 42], d: 'The language that makes pages interactive.' },
    { n: 'React.js', pos: [35, 44], d: 'Component-based interfaces and state.' } ] },
  { id: 'be', name: 'Backend Development', pos: [78, 28], items: [
    { n: 'Node.js', pos: [92, 12], d: 'JavaScript on the server for APIs and tooling.' } ] },
  { id: 'db', name: 'Database', pos: [78, 74], items: [
    { n: 'SQL', pos: [92, 90], d: 'Querying and modelling relational data.' } ] },
  { id: 'tl', name: 'Development Tools', pos: [22, 74], items: [
    { n: 'Git', pos: [6, 66], d: 'Version control for tracking every change.' },
    { n: 'GitHub', pos: [28, 92], d: 'Hosting code and collaborating on repositories.' } ] }
]
