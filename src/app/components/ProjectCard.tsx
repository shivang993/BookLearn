import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';
import { ArrowUpRight } from 'lucide-react';

interface ProjectCardProps {
  title: string;
  description: string;
  category: string;
  image: string;
  tags: string[];
}

export function ProjectCard({ title, description, category, image, tags }: ProjectCardProps) {
  return (
    <div className="group bg-zinc-900 rounded-xl overflow-hidden border border-white/10 hover:border-white/20 transition-all">
      <div className="aspect-video overflow-hidden">
        <ImageWithFallback
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      
      <div className="p-6">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm text-gray-500 uppercase tracking-wider">{category}</span>
          <ArrowUpRight className="text-gray-400 group-hover:text-white transition-colors" size={20} />
        </div>
        
        <h3 className="text-xl text-white mb-2">{title}</h3>
        <p className="text-gray-400 mb-4">{description}</p>
        
        <div className="flex flex-wrap gap-2">
          {tags.map((tag, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-white/5 text-gray-400 rounded-full text-sm"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
