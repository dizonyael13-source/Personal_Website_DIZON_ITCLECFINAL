// Edit this file to update the whole site.
export const profile = {
  name: "Andrie Yael Dizon",
  nickname: "Yael",
  role: "BS Information Technology student",
  school: "Adamson University",
  intro:
    "I'm an IT student who enjoys building things for the web and figuring out how software works. I'm learning something new every semester and looking for chances to put it into practice.",
  welcome: "Welcome to my corner of the internet.",
};

// Cards that float around the avatar in the hero
export const floatCards = [
  { tag: "IT", text: "BSIT Student @ Adamson" },
  { tag: "C#", text: "JavaScript and C# focus" },
  { tag: "</>", text: "HTML, CSS and web basics" },
];

// Words that scroll across the banner under the hero
export const marquee = ["Andrie Yael Dizon", "BSIT Student", "Adamson University", "JavaScript", "C#", "HTML and CSS"];

export const education = [
  { level: "College", school: "Adamson University", detail: "BS Information Technology", period: "Present", current: true },
  { level: "Senior High School", school: "Pasay City South High School", detail: "STEM (Engineering / Science / ITC) · Grade 11 2nd semester to Grade 12", period: "Grade 11 – 12" },
  { level: "Senior High School", school: "Southeastern College", detail: "STEM (Engineering / Science / ITC) · Grade 11 1st semester", period: "Grade 11" },
  { level: "Junior High School", school: "President Corazon C. Cory Aquino National High School (PCCCANHS)", detail: "Junior High School", period: "Grades 7 – 10" },
  { level: "Elementary", school: "Baclaran Elementary School Unit 1", detail: "Elementary", period: "Grades 1 – 6" },
];

export const about = {
  paragraphs: [
    "I'm a pretty typical student: I like staying up a little too late working on projects, I'm always curious about how apps and websites are made, and I learn best by building something and breaking it a few times.",
    "Outside of school I like to unwind with games, music and hanging out with friends and family. Those breaks usually end up giving me my best ideas.",
  ],
  interests: ["Web development", "Gaming", "Music", "Tech gadgets", "Movies and series", "Hanging out with friends"],
};

// Each skill opens a short detail on hover or tap. Edit the text freely.
export const skills = [
  {
    group: "Programming and web",
    blurb: "What I use to build and practice.",
    items: [
      { tag: "JS", name: "JavaScript", detail: "Adds interactivity to pages: buttons, menus and small effects like the ones on this site." },
      { tag: "C#", name: "C#", detail: "What I use in class to practice programming logic and object-oriented basics." },
      { tag: "H5", name: "HTML", detail: "Structures every page I build: headings, sections, links and forms." },
      { tag: "CSS", name: "CSS", detail: "Layouts, colors and responsive design so a page works on phones and desktops." },
      { tag: "RE", name: "Basic React", detail: "Component-based pages. This website is built with React and Next.js." },
      { tag: "Git", name: "Git and GitHub", detail: "Saves my projects and publishes them. This site deploys straight from GitHub." },
    ],
  },
  {
    group: "General IT",
    blurb: "Everyday skills that come with the course.",
    items: [
      { tag: "FX", name: "Troubleshooting", detail: "Working out what went wrong on a computer or in code, one step at a time." },
      { tag: "PC", name: "Computer basics", detail: "Comfortable with operating systems, files, software and hardware basics." },
      { tag: "MS", name: "Microsoft Office", detail: "Word, Excel and PowerPoint for school documents and presentations." },
      { tag: "PS", name: "Problem solving", detail: "Breaking big tasks into smaller steps and finishing them." },
    ],
  },
];

export const contact = [
  { label: "School email", value: "andrie.yael.dizon@adamson.edu.ph", href: "mailto:andrie.yael.dizon@adamson.edu.ph", note: "Professional", copy: true },
  { label: "Personal email", value: "dizonyael13@gmail.com", href: "mailto:dizonyael13@gmail.com", note: "Personal", copy: true },
  { label: "Phone", value: "0945 883 5315", href: "tel:+639458835315", note: "Mobile", copy: true, raw: "09458835315" },
  { label: "GitHub", value: "github.com/dizonyael13-source", href: "https://github.com/dizonyael13-source", note: "My projects", external: true },
];