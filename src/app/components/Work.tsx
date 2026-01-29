import { ProjectCard } from './ProjectCard';

const projects = [
  {
    title: 'Mobile Banking App',
    description: 'Redesigned mobile banking experience for a leading fintech company, increasing user engagement by 45%.',
    category: 'Mobile Design',
    image: 'https://images.unsplash.com/photo-1661246627162-feb0269e0c07?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBkZXNpZ24lMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzY5NTc5MDM0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    tags: ['UI/UX', 'Mobile', 'Fintech'],
  },
  {
    title: 'Analytics Dashboard',
    description: 'Created a comprehensive analytics platform that simplifies complex data visualization for enterprise clients.',
    category: 'Web Design',
    image: 'https://images.unsplash.com/photo-1748609160056-7b95f30041f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWJzaXRlJTIwZGFzaGJvYXJkJTIwYW5hbHl0aWNzfGVufDF8fHx8MTc2OTU1MjE0NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    tags: ['Dashboard', 'Data Viz', 'Enterprise'],
  },
  {
    title: 'Design System',
    description: 'Built a scalable design system that improved development efficiency and brand consistency across products.',
    category: 'System Design',
    image: 'https://images.unsplash.com/photo-1698434156098-68e834638679?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1c2VyJTIwZXhwZXJpZW5jZSUyMGRlc2lnbiUyMHdpcmVmcmFtZXxlbnwxfHx8fDE3Njk1MTIyMjN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    tags: ['Components', 'Documentation', 'Figma'],
  },
];

export function Work() {
  return (
    <section id="work" className="min-h-screen bg-black px-6 py-24">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl text-white mb-4">Selected Work</h2>
          <p className="text-gray-400 text-xl max-w-2xl">
            A collection of projects that showcase my approach to solving design challenges.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 grid-cols-1 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}