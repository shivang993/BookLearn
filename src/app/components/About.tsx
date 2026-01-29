import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';
import { Award, Users, Zap } from 'lucide-react';
import { useState, useEffect } from 'react';

export function About() {
  const images = [
    {
      url: 'https://images.unsplash.com/photo-1622579521534-8252f7da47fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBtaW5pbWFsaXN0JTIwd29ya3NwYWNlJTIwZGVza3xlbnwxfHx8fDE3Njk1MjEyOTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      text: 'Workspace Design'
    },
    {
      url: 'https://images.unsplash.com/photo-1630522790862-73f100c60da2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMGRlc2lnbmVyJTIwd29ya2luZyUyMGxhcHRvcHxlbnwxfHx8fDE3Njk2MDEzMDJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      text: 'Creative Process'
    },
    {
      url: 'https://images.unsplash.com/photo-1768659347532-74d3b1efb0ae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNpZ24lMjB0ZWFtJTIwY29sbGFib3JhdGlvbiUyMG1lZXRpbmd8ZW58MXx8fHwxNzY5NTEzOTE2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      text: 'Team Collaboration'
    },
    {
      url: 'https://images.unsplash.com/photo-1727812100173-b33044cd3071?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNpZ25lciUyMHNrZXRjaGluZyUyMHdpcmVmcmFtZSUyMG5vdGVib29rfGVufDF8fHx8MTc2OTYwMTMwM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      text: 'Sketching Ideas'
    }
  ];

  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 3000); // Change image every 3 seconds

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <section id="about" className="min-h-screen bg-zinc-950 px-6 py-24">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden border border-white/10 relative">
              <ImageWithFallback
                src={images[currentImageIndex].url}
                alt={images[currentImageIndex].text}
                className="w-full h-full  object-cover transition-opacity duration-3000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-8 left-8">
                <p className="text-white text-2xl">{images[currentImageIndex].text}</p>
              </div>
            </div>
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-white/5 rounded-2xl -z-10"></div>
          </div>
          
          <div>
            <h2 className="text-4xl md:text-5xl text-white mb-6">About Me</h2>
            <p className="text-gray-400 text-lg mb-6">
              I'm a UX designer with over 8 years of experience creating digital experiences 
              that bridge the gap between user needs and business goals.
            </p>
            <p className="text-gray-400 text-lg">
              My approach combines user research, data-driven insights, and creative problem-solving 
              to deliver designs that are both beautiful and functional.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}