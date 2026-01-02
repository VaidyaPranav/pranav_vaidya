// index.js
export const servicesData = [
  {
    title: "FullStack Development",
    description:
      "Your business deserves a fast, secure, and future-proof digital foundation. I develop custom web apps with clean architecture, optimized databases, and seamless integrations—ensuring reliability at every layer.",
    items: [
      {
        title: "Backend Engineering",
        description: "(REST/GraphQL APIs, Microservices, Auth Systems)",
      },
      {
        title: "Frontend Excellence",
        description: "(React, Vue, TypeScript, Interactive UI/UX)",
      },
      {
        title: "Database Design",
        description: "(SQL/NoSQL Optimization, Scalable Structures)",
      },
    ],
  },
  /*{
    title: "DevOps & Cloud Solutions",
    description:
      "Deploying applications shouldn’t be guesswork. I use modern DevOps practices and cloud platforms to automate workflows, secure your infrastructure, and ensure your application runs smoothly—24/7, even at scale.",
    items: [
      {
        title: "CI/CD Pipelines",
        description: "(GitHub Actions, Docker, Kubernetes)",
      },
      {
        title: "Server Management ",
        description: "(Linux, Nginx, Load Balancing)",
      },
      {
        title: "Performance Tuning",
        description: "(Caching, Compression, Lighthouse 90+ Scores)",
      },
    ],
  },*/
  {
    title: " Exploring Data Science & Machine Intelligence",
    description:
      "Modern apps need more than code — they need intelligence.I explore Data Science, Machine Learning, and LLMs to analyze data, build smart features, and add AI-driven capabilities into my MERN and full-stack projects.",
      items: [{
        title: "Data Analysis",
        description: "Cleaning, transforming, and understanding datasets to uncover patterns and insights.",
      },
      {
        title: "Machine Learning Models",
        description: "Experimenting with ML algorithms, model training, evaluation, and real-world applications",
      },
      {
        title: "LLM Integration",
        description: "Working with embeddings, prompts, and AI APIs to bring natural-language intelligence into my apps.",
      },
    ],
  },
  /*
  {
    title: "AI-Powered Applications",
    description:
      "User experiences are evolving. I build modern MERN applications enhanced with AI-driven features—making products smarter, more intuitive, and future-ready.",
    items: [
      {
        title: "Intelligent Features",
        description: "AI-assisted search, recommendations, chatbots, and automated workflows.",
      },
      {
        title: "Context aware Interfaces",
        description: "Using ML & LLMs to personalize interfaces based on user behavior and real-time data.",
      },
      {
        title: "Data enhanced applications",
        description: "Integrating datasets, analytics dashboards, and visual insights into full-stack apps.",
      },
    ],
  },*/
];
export const projects = [
  {
    id: 1,
    name: "Built an e commerce Store for groceries",
    description:
      "An online store specializing in in dresses , groceries, and fashion accessories with a sleek, modern design.",
    href: "https://www.linkedin.com/posts/pranav-vaidya-7b7825320_webdevelopment-fullstack-reactjs-activity-7319611526753964032-vifx?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAFFHqDsBaymZZGqrtHQyElMCIYuBD3LIWA0",
    image: "/assets/projects/ecommerce_web.jpg",
    bgImage: "/assets/backgrounds/blanket.jpg",
    frameworks: [
      { id: 1, name: "React" },
      { id: 5, name: "Tailwind CSS" },
    ],
  },
  {
    id: 2,
    name: "Plant Shop E-commerce",
    description:
      "An online store specializing in rare and decorative plants with a clean, user-friendly interface.",
    href: "https://www.linkedin.com/posts/pranav-vaidya-7b7825320_webdevelopment-fullstack-reactjs-activity-7319611526753964032-vifx?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAFFHqDsBaymZZGqrtHQyElMCIYuBD3LIWA0",
    image: "/assets/projects/plant-shop.jpg",
    bgImage: "/assets/backgrounds/curtains.jpg",
    frameworks: [
      { id: 1, name: "React" },
      { id: 2, name: "Next.js" },
      { id: 3, name: "Stripe API" },
      { id: 4, name: "Tailwind CSS" },
    ],
  },
  {
    id: 3,
    name: "CEZAR ",
    description:
      "Build a website for our collage fest registration and information portal.",
    href: "https://www.linkedin.com/posts/pranav-vaidya-7b7825320_webdevelopment-cezar-activity-7312394433356800000-Fgq6?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAFFHqDsBaymZZGqrtHQyElMCIYuBD3LIWA0",
    image: "/assets/projects/cezar.png",
    bgImage: "/assets/backgrounds/map.jpg",
    frameworks: [
      { id: 1, name: "react.js" },
      { id: 2, name: "JWT|Json web token" },
      { id: 3, name: "SQL Server" },
      { id: 4, name: "Authentication" },

    ],
  },
    {
    id: 4,
    name: " A Full Stack User Authentication System!",
    description:
      "A secure user authentication system with registration, login, password hashing, and protected routes.",
    href: "https://www.linkedin.com/posts/pranav-vaidya-7b7825320_pranavvaidya-activity-7329408205648748544-KMwO?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAFFHqDsBaymZZGqrtHQyElMCIYuBD3LIWA0",
    image: "/assets/projects/zz1.png",
    bgImage: "/assets/backgrounds/table.jpg",
    frameworks: [
      { id: 1, name: "React.js" },
      { id: 2, name: "Tailwind CSS" },

    ],
  },
  {
    id: 5,
    name: "Employee Management System",
    description:
      "Built a secure and dynamic system where admins can Create, Read, Update, and Delete employee records — with full authentication and validation to protect sensitive data.",
    href: "https://www.linkedin.com/posts/pranav-vaidya-7b7825320_webapp-crud-authentication-activity-7330951527781621761-V7E-?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAFFHqDsBaymZZGqrtHQyElMCIYuBD3LIWA0",
    bgImage: "/assets/backgrounds/poster.jpg",
    image: "/assets/projects/fs2.png",
    frameworks: [
      { id: 1, name: "React.js" },
      { id: 3, name: "MySQL" },
      { id: 4, name: "SCSS" },
    ],
  },

  {
    id: 6,
    name: "CAMPUS EXPLORE PORTAL | social media platform for college students",
    description: "Great platform as well as a startup idea for college students to explore their campus events, connect with peers, and stay updated on campus news. Also used for the hiring teams which vist the campus. Live demo  is provided below and for login details visit the linkedin post.",
   
    href: "https://www.linkedin.com/posts/pranav-vaidya-7b7825320_campus-explore-portal-just-launched-my-activity-7354564113097773056-IS98?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAFFHqDsBaymZZGqrtHQyElMCIYuBD3LIWA0",
    image: "/assets/projects/cep.png",
    bgImage: "/assets/backgrounds/curtains.jpg",
    frameworks: [
      { id: 1, name: "React.js" },
      { id: 2, name: "Node.js" },
      { id: 3, name: "Express.js" },
      { id: 4, name: " MySQL" },
    ],
  },
];
export const socials = [
  { name: "Instagram", href: "https://www.instagram.com/mr_pranu_1/" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/pranav-vaidya-7b7825320/" },
  { name: "GitHub", href: "https://github.com/VaidyaPranav" },
];
