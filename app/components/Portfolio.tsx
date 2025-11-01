'use client';

import { useState } from 'react';

type Tab = 'about' | 'projects' | 'blog';

export default function Portfolio() {
  const [activeTab, setActiveTab] = useState<Tab>('about');

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-50 via-white to-zinc-50 dark:from-black dark:via-zinc-950 dark:to-black">
      <div className="container mx-auto px-4 py-8 md:px-8 lg:px-16">
        {/* Header */}
        <header className="mb-12 text-center">
          <h1 className="mb-4 text-5xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 md:text-6xl">
            Portfolio
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400">
            Welcome to my work and thoughts
          </p>
        </header>

        {/* Tab Navigation */}
        <nav className="mb-8 flex justify-center border-b border-zinc-200 dark:border-zinc-800">
          <div className="flex gap-1">
            {(['about', 'projects', 'blog'] as Tab[]).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative px-6 py-4 text-sm font-medium transition-all duration-200 ${
                  activeTab === tab
                    ? 'text-zinc-900 dark:text-zinc-50'
                    : 'text-zinc-500 hover:text-zinc-700 dark:text-zinc-500 dark:hover:text-zinc-300'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
                {activeTab === tab && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-zinc-900 dark:bg-zinc-50" />
                )}
              </button>
            ))}
          </div>
        </nav>

        {/* Tab Content */}
        <main className="mx-auto max-w-4xl">
          {activeTab === 'about' && <AboutSection />}
          {activeTab === 'projects' && <ProjectsSection />}
          {activeTab === 'blog' && <BlogSection />}
        </main>
      </div>
    </div>
  );
}

function AboutSection() {
  const coreExpertise = [
    'React',
    'Next.js',
    'TypeScript',
    'JavaScript',
    'Node.js',
    'Python',
  ];

  const productsBuilt = [
    'Product Name One',
    'Product Name Two',
    'Product Name Three',
    'Product Name Four',
  ];

  return (
    <section className="animate-fade-in">
      <div className="rounded-2xl bg-white p-8 shadow-sm dark:bg-zinc-900 md:p-12">
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Left Column */}
          <div className="space-y-8">
            {/* Name */}
            <div>
              <h2 className="text-4xl font-bold text-zinc-900 dark:text-zinc-50 md:text-5xl">
                Your Name
              </h2>
            </div>

            {/* Headline */}
            <div>
              <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                Headline
              </h3>
              <p className="text-xl text-zinc-700 dark:text-zinc-300">
                Your professional headline or tagline goes here
              </p>
            </div>

            {/* Core Expertise */}
            <div>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                Core Expertise
              </h3>
              <div className="flex flex-wrap gap-2">
                {coreExpertise.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full bg-zinc-100 px-4 py-2 text-sm font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Contact */}
            <div>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                Contact
              </h3>
              <div className="space-y-2 text-zinc-700 dark:text-zinc-300">
                <div>
                  <a
                    href="mailto:your.email@example.com"
                    className="hover:text-zinc-900 dark:hover:text-zinc-100"
                  >
                    your.email@example.com
                  </a>
                </div>
                <div>
                  <a
                    href="https://linkedin.com/in/yourprofile"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-zinc-900 dark:hover:text-zinc-100"
                  >
                    LinkedIn
                  </a>
                </div>
                <div>
                  <a
                    href="https://github.com/yourusername"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-zinc-900 dark:hover:text-zinc-100"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            {/* About */}
            <div>
              <h3 className="mb-4 text-xl font-semibold text-zinc-900 dark:text-zinc-50">
                About
              </h3>
              <div className="space-y-4 text-zinc-700 dark:text-zinc-300">
                <p className="leading-relaxed">
                  Write a brief introduction about yourself. Share your passion,
                  what drives you, and what makes you unique in your field.
                </p>
                <p className="leading-relaxed">
                  This section is a great place to highlight your personality,
                  values, and what you're looking for in your career or
                  projects.
                </p>
              </div>
            </div>

            {/* Professional Background */}
            <div>
              <h3 className="mb-4 text-xl font-semibold text-zinc-900 dark:text-zinc-50">
                Professional Background
              </h3>
              <div className="space-y-4 text-zinc-700 dark:text-zinc-300">
                <p className="leading-relaxed">
                  Describe your professional journey here. Include your
                  experience, education, key achievements, and career milestones.
                </p>
                <p className="leading-relaxed">
                  You can mention your current role, past positions, and any
                  notable accomplishments that showcase your expertise.
                </p>
              </div>
            </div>

            {/* List of Products Built */}
            <div>
              <h3 className="mb-4 text-xl font-semibold text-zinc-900 dark:text-zinc-50">
                Products Built
              </h3>
              <ul className="space-y-3 text-zinc-700 dark:text-zinc-300">
                {productsBuilt.map((product, index) => (
                  <li
                    key={index}
                    className="flex items-start before:mr-3 before:mt-2 before:h-1.5 before:w-1.5 before:flex-shrink-0 before:rounded-full before:bg-zinc-400 dark:before:bg-zinc-500"
                  >
                    {product}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<number>(0);

  const projects = [
    {
      title: 'Project One',
      description:
        'A brief description of your project. What problem does it solve? What technologies did you use?',
      tags: ['React', 'Next.js', 'TypeScript'],
      link: '#',
      blurbs: [
        'This project was built to solve a specific problem in the industry. It addresses key challenges that users face on a daily basis.',
        'The technical implementation involved using modern web technologies and best practices. The architecture was designed for scalability and maintainability.',
        'Key achievements include improved user experience, reduced load times, and increased engagement metrics. The project received positive feedback from users.',
        'Throughout the development process, I learned valuable lessons about performance optimization, user experience design, and working with complex state management.',
      ],
    },
    {
      title: 'Project Two',
      description:
        'Another project description. Highlight the key features and your role in the project.',
      tags: ['Python', 'Django', 'PostgreSQL'],
      link: '#',
      blurbs: [
        'This project focused on backend development and API design. It required careful planning of database schemas and efficient data processing.',
        'I implemented several key features including user authentication, data validation, and real-time updates. The system handles high traffic efficiently.',
        'The project involved collaboration with a team of developers and designers. My role included leading the backend development and mentoring junior developers.',
        'Technologies used include Python for backend logic, Django framework for rapid development, and PostgreSQL for reliable data storage. The project is production-ready.',
      ],
    },
    {
      title: 'Project Three',
      description:
        'Share more about this project. What makes it special? What did you learn?',
      tags: ['JavaScript', 'Node.js', 'MongoDB'],
      link: '#',
      blurbs: [
        'This full-stack application demonstrates expertise in JavaScript ecosystem. It showcases modern development practices and clean code principles.',
        'The project features real-time updates, responsive design, and cross-platform compatibility. Users can access it from any device seamlessly.',
        'I experimented with new technologies and patterns during this project, which expanded my skill set significantly. It was a great learning experience.',
        'The application is deployed and actively used by users. It has proven to be reliable and performant under various load conditions.',
      ],
    },
  ];

  return (
    <section className="animate-fade-in">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">
          Projects
        </h2>
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">
          A collection of my recent work and projects
        </p>
      </div>
      <div className="rounded-2xl bg-white p-8 shadow-sm dark:bg-zinc-900 md:p-12">
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Left Column - Project List */}
          <div className="space-y-4">
            {projects.map((project, index) => (
              <button
                key={index}
                onClick={() => setSelectedProject(index)}
                className={`w-full rounded-xl p-6 text-left transition-all duration-200 ${
                  selectedProject === index
                    ? 'bg-zinc-100 shadow-md dark:bg-zinc-800'
                    : 'bg-zinc-50 hover:bg-zinc-100 dark:bg-zinc-950 dark:hover:bg-zinc-800'
                }`}
              >
                <h3
                  className={`mb-2 text-xl font-semibold transition-colors ${
                    selectedProject === index
                      ? 'text-zinc-900 dark:text-zinc-50'
                      : 'text-zinc-700 dark:text-zinc-300'
                  }`}
                >
                  {project.title}
                </h3>
                <p className="mb-3 text-sm text-zinc-600 dark:text-zinc-400">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-zinc-200 px-3 py-1 text-xs font-medium text-zinc-700 dark:bg-zinc-700 dark:text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </button>
            ))}
          </div>

          {/* Right Column - Project Details/Blurbs */}
          <div className="space-y-6">
            <div>
              <h3 className="mb-6 text-2xl font-bold text-zinc-900 dark:text-zinc-50">
                {projects[selectedProject].title}
              </h3>
              <div className="space-y-4">
                {projects[selectedProject].blurbs.map((blurb, index) => (
                  <p
                    key={index}
                    className="leading-relaxed text-zinc-700 dark:text-zinc-300"
                  >
                    {blurb}
                  </p>
                ))}
              </div>
              <div className="mt-6">
                <a
                  href={projects[selectedProject].link}
                  className="inline-flex items-center text-sm font-medium text-zinc-900 underline transition-colors hover:text-zinc-600 dark:text-zinc-400 dark:hover:text-zinc-200"
                >
                  View Project →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function BlogSection() {
  const blogPosts = [
    {
      title: 'My First Blog Post',
      date: 'January 15, 2024',
      excerpt:
        'This is a brief excerpt from your blog post. It gives readers a preview of what they can expect to learn or discover...',
      link: '#',
    },
    {
      title: 'Learning React Hooks',
      date: 'February 3, 2024',
      excerpt:
        'Share your thoughts, learnings, or experiences. This could be about technical topics, career advice, or personal insights...',
      link: '#',
    },
    {
      title: 'Building My First Portfolio',
      date: 'March 10, 2024',
      excerpt:
        'Write about your journey, challenges you faced, and what you learned along the way. Be authentic and helpful...',
      link: '#',
    },
  ];

  return (
    <section className="animate-fade-in space-y-6">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">
          Blog
        </h2>
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">
          Thoughts, tutorials, and insights from my journey
        </p>
      </div>
      <div className="space-y-6">
        {blogPosts.map((post, index) => (
          <article
            key={index}
            className="group rounded-2xl bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-md dark:bg-zinc-900"
          >
            <div className="mb-2 text-sm text-zinc-500 dark:text-zinc-400">
              {post.date}
            </div>
            <h3 className="mb-3 text-xl font-semibold text-zinc-900 dark:text-zinc-50">
              {post.title}
            </h3>
            <p className="mb-4 text-zinc-600 dark:text-zinc-400">
              {post.excerpt}
            </p>
            <a
              href={post.link}
              className="text-sm font-medium text-zinc-900 underline transition-colors hover:text-zinc-600 dark:text-zinc-400 dark:hover:text-zinc-200"
            >
              Read More →
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

