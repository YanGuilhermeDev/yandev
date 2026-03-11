import { projects } from '@/data/portfolio';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { cn } from '@/lib/utils';
import { ProjectCard } from './ProjectCard';

export function Projects() {
  const { ref, isVisible } = useScrollAnimation();
  const displayedProjects = projects;

  return (
    <section id="projects" className="py-24 md:py-32 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-primary/5 pointer-events-none" />
      
      <div ref={ref} className="section-container relative z-10">
        {/* Section header */}
        <div
          className={cn(
            'text-center mb-16 opacity-0',
            isVisible && 'animate-fade-up'
          )}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Meus <span className="text-gradient">Projetos</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Uma seleção dos projetos mais relevantes que desenvolvi ao longo da minha carreira
          </p>
        </div>

        {/* Projects grid with animation */}
        <div 
          className={cn(
            'grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12',
            isVisible && 'animate-fade-in'
          )}
        >
          {displayedProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              isVisible={isVisible}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
