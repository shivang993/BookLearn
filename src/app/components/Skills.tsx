import { Figma, Smartphone, Layout, Palette, Code, Users, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';

const skills = [
  {
    icon: Figma,
    title: 'Design Tools',
    items: ['Figma', 'Adobe XD', 'Sketch', 'Photoshop', 'Illustrator'],
  },
  {
    icon: Smartphone,
    title: 'Mobile Design',
    items: ['iOS Design', 'Android Design', 'Responsive Design', 'Progressive Web Apps'],
  },
  {
    icon: Layout,
    title: 'Web Design',
    items: ['UI/UX Design', 'Interaction Design', 'Information Architecture', 'Wireframing'],
  },
  {
    icon: Palette,
    title: 'Visual Design',
    items: ['Typography', 'Color Theory', 'Brand Identity', 'Iconography'],
  },
  {
    icon: Code,
    title: 'Prototyping',
    items: ['HTML/CSS', 'React', 'Framer', 'ProtoPie'],
  },
  {
    icon: Users,
    title: 'Research',
    items: ['User Testing', 'A/B Testing', 'Analytics', 'Personas'],
  },
];

export function Skills() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const itemsPerPage = 3;
  const totalPages = Math.ceil(skills.length / itemsPerPage);

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % totalPages);
  };

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + totalPages) % totalPages);
  };

  const currentSkills = skills.slice(
    currentIndex * itemsPerPage,
    (currentIndex + 1) * itemsPerPage
  );

  return (
    <section id="skills" className="min-h-screen bg-black px-6 py-24">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl text-white mb-4">Skills & Expertise</h2>
          <p className="text-gray-400 text-xl max-w-2xl">
            A diverse toolkit for creating exceptional user experiences.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 transition-all duration-500 ease-in-out">
          {currentSkills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <div
                key={index}
                className="p-8 bg-[rgb(40,41,37)] rounded-xl border border-white/10 hover:border-white/20 transition-colors animate-in fade-in duration-500"
              >
                <div className="p-3 bg-white/5 rounded-lg w-fit mb-4">
                  <Icon className="text-white" size={28} />
                </div>
                <h3 className="text-xl text-white mb-4">{skill.title}</h3>
                <ul className="space-y-2">
                  {skill.items.map((item, i) => (
                    <li key={i} className="text-gray-400 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-gray-600 rounded-full"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="flex justify-center mt-8">
          <button
            className="text-gray-400 hover:text-white transition-colors"
            onClick={handlePrev}
            disabled={currentIndex === 0}
          >
            <ChevronLeft size={24} />
          </button>
          <button
            className="text-gray-400 hover:text-white transition-colors"
            onClick={handleNext}
            disabled={currentIndex === totalPages - 1}
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>
    </section>
  );
}