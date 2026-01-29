import { ArrowRight } from 'lucide-react';
import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';

export function Hero() {
  const scrollToWork = () => {
    const element = document.getElementById('work');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-6 bg-black">
      <div className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="text-left">
          <div className="inline-block px-4 py-2 mb-6 border border-white/20 rounded-full">
            <span className="text-gray-400">Our Learners</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl text-white mb-6">
          Learn Skills
            {/* <br></br><span className='text-blue-300'>From</span>  */}
            <br />
           from Instructors
          </h1>
          
          <p className="text-xl text-gray-400 mb-12 max-w-2xl">
            I design intuitive and beautiful interfaces that solve real problems and delight users.
          </p>
          
          <button
            onClick={scrollToWork}
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-black hover:bg-gray-200 transition-colors rounded-lg"
          >
            View My Work
            <ArrowRight size={20} />
          </button>
        </div>
        
        <div className="relative">
          <div className="aspect-square rounded-2xl overflow-hidden border border-white/10">
            <ImageWithFallback
              src="https://img.freepik.com/free-vector/virtual-graduation-ceremony-with-college-graduate_23-2148571733.jpg?semt=ais_hybrid&w=740&q=80"
              alt="UX Designer"
              className="mt-32  rounded-lg overflow-hidden bg-black/40 backdrop-blur-md w-full h-full  object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-white/5 rounded-2xl -z-10"></div>
        </div>
      </div>
    </section>
  );
}