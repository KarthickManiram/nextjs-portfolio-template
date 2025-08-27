import { FaGithub, FaLinkedin, FaEnvelope, FaFileAlt } from "react-icons/fa";

export const heroSection = {
  greeting: "Hi, my name is",
  name: "John Doe",
  tagline: "I build modern web applications",
  description: "I'm a passionate frontend developer specializing in creating interactive, user-friendly websites and web apps using React, Next.js, and modern web technologies.",
  ctaText: "Get in Touch",
  resumeTxt: "View Resume",
};

export const aboutSection = {
  title: "About Me",
  subtitle: "Who I Am",
  paragraphs: [
    "I am a passionate web developer with over 8 years of experience building engaging and responsive web applications. I love turning complex problems into simple, intuitive solutions.",
    "My journey started with HTML and CSS, and over the years, I have mastered modern JavaScript frameworks like React and Vue. I enjoy collaborating with teams and continuously learning new technologies.",
    "Outside of coding, I enjoy photography, traveling, and exploring the latest trends in technology."
  ],
  skills: [
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "HTML & CSS",
    "Tailwind CSS",
    "Git & GitHub",
    "RESTful APIs"
  ],
};

export const stackSection = {
	title: "My Stack",
	stacks: [
		{
			category: "Front-End",
			skills: [
				{
					src: "/stack-icons/front-end/React.webp",
					alt: "React.js",
					label: "React.js",
				},
				{
					src: "/stack-icons/front-end/nextjs.png",
					alt: "Next.js",
					label: "Next.js",
				},
				{
					src: "/stack-icons/front-end/html.png",
					alt: "HTML5",
					label: "HTML5",
				},
				{ src: "/stack-icons/front-end/css.png", alt: "CSS3", label: "CSS3" },
				{
					src: "/stack-icons/front-end/bootstrap.png",
					alt: "Bootstrap",
					label: "Bootstrap",
				},
				{
					src: "/stack-icons/front-end/js.png",
					alt: "JavaScript",
					label: "JavaScript",
				},
				{
					src: "/stack-icons/front-end/typescript.png",
					alt: "TypeScript",
					label: "TypeScript",
				},
				{ src: "/stack-icons/front-end/php.png", alt: "PHP", label: "PHP" },
			],
		},
		{
			category: "Back-End",
			skills: [
				{
					src: "/stack-icons/back-end/python.png",
					alt: "Python",
					label: "Python",
				},
				{
					src: "/stack-icons/back-end/flask.jpg",
					alt: "Flask",
					label: "Flask",
				},
				{
					src: "/stack-icons/back-end/fastapi.png",
					alt: "FastAPI",
					label: "FastAPI",
				},
				{
					src: "/stack-icons/back-end/nodejs.png",
					alt: "Node.js",
					label: "Node.js",
				},
			],
		},
		{
			category: "Databases",
			skills: [
				{
					src: "/stack-icons/databases/postgresql.png",
					alt: "PostgreSQL",
					label: "PostgreSQL",
				},
				{
					src: "/stack-icons/databases/mysql.png",
					alt: "MySQL",
					label: "MySQL",
				}
			],
		},
		{
			category: "Data Science & ML",
			skills: [
				{
					src: "/stack-icons/DS-ML/pandas.png",
					alt: "Pandas",
					label: "Pandas",
				},
				{ src: "/stack-icons/DS-ML/numpy.svg", alt: "NumPy", label: "NumPy" },
				{ src: "/stack-icons/DS-ML/Rlogo.png", alt: "R", label: "R" },
			],
		},
		{
			category: "Cloud & DevOps",
			skills: [
				{
					src: "/stack-icons/devops/docker.png",
					alt: "Docker",
					label: "Docker",
				},
				{ src: "/stack-icons/devops/git.png", alt: "Git", label: "Git" },
				{ src: "/stack-icons/devops/aws.png", alt: "AWS", label: "AWS" },
			],
		},
	],
};

export const experienceSection = {
  title: "Where I've Worked",
  experience: [
    {
      id: 1,
      title: "TechCorp Solutions",
      role: "Senior Frontend Developer",
      range: "Aug 2020 - Present",
      link: "https://techcorp.example.com",
      description: [
        "Led the development of a modern web application using React and TypeScript.",
        "Optimized website performance, reducing load times by 30%.",
        "Mentored junior developers and conducted code reviews."
      ],
    },
    {
      id: 2,
      title: "Innovatech Labs",
      role: "Frontend Developer",
      range: "Dec 2018 - Jun 2020",
      link: "https://innovatech.example.com",
      description: [
        "Developed responsive UI components using React and styled-components.",
        "Collaborated with UX designers to improve user experience across multiple products.",
        "Integrated RESTful APIs and ensured cross-browser compatibility."
      ],
    },
    {
      id: 3,
      title: "CreativeSoft Inc.",
      role: "Junior Web Developer",
      range: "Nov 2014 - Dec 2018",
      link: "https://creativesoft.example.com",
      description: [
        "Maintained and updated company websites using HTML, CSS, and JavaScript.",
        "Assisted in developing small internal tools to streamline workflow.",
        "Worked closely with senior developers to implement new features."
      ],
    },
  ],
};


export const jobSection = {
  title: "My Experience",
  jobs: [
    {
      company: "TechCorp Solutions",
      role: "Senior Frontend Developer",
      duration: "Aug 2020 - Present",
    },
    {
      company: "Innovatech Labs",
      role: "Frontend Developer",
      duration: "Dec 2018 - Jun 2020",
    },
    {
      company: "CreativeSoft Inc.",
      role: "Junior Web Developer",
      duration: "Nov 2014 - Dec 2018",
    },
  ],
};


export const projectsSection = {
  title: "Selected Projects",
  subtitle: "Featured Projects",
  projects: [
    {
      id: 1,
      title: "Portfolio Website",
      href: "#",
      image: "/images/portfolio.png",
      technologies: ["React", "Tailwind CSS", "Framer Motion"],
    },
    {
      id: 2,
      title: "E-commerce Store",
      href: "#",
      image: "/images/ecommerce.png",
      technologies: ["Next.js", "Firebase", "Stripe API"],
    },
    {
      id: 3,
      title: "Task Manager App",
      href: "#",
      image: "/images/taskmanager.png",
      technologies: ["React", "Node.js", "Express", "MongoDB"],
    },
    {
      id: 4,
      title: "Blog Platform",
      href: "#",
      image: "/images/blog.png",
      technologies: ["Gatsby", "GraphQL", "Markdown"],
    },
    {
      id: 5,
      title: "Dashboard Analytics",
      href: "#",
      image: "/images/dashboard.png",
      technologies: ["React", "Chart.js", "REST API"],
    },
  ],
};

export const contactSection = {
  title: "Get In Touch",
  description:
    "I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision. Feel free to reach out and say hello!",
  ctaText: "Say Hello",
};

export const footerText = {
	copyright: `©2025  John Doe. All Rights Reserved.`,
	credits: "Designed & Built by Karthick Maniram",
};

export const socialItems = {
    socialLinks : [
        {
            name: "GitHub",
            icon: FaGithub,
            href: "https://github.com/your-username",
            ariaLabel: "GitHub Profile",
        },
        {
            name: "LinkedIn",
            icon: FaLinkedin,
            href: "https://linkedin.com/in/your-username",
            ariaLabel: "LinkedIn Profile",
        },
        {
            name: "Email",
            icon: FaEnvelope,
            href: "mailto:example@example.com",
            ariaLabel: "Send Email",
        },
        {
            name: "Resume",
            icon: FaFileAlt,
            href: "/Dummy_Portfolio.pdf",
            ariaLabel: "Resume",
        },
    ]
};
