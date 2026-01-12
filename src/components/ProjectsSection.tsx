import * as LucideIcons from 'lucide-react';
import { siteConfig } from '@/config/siteConfig';

// Dynamic icon component
const DynamicIcon = ({ name, className }: { name: string; className?: string }) => {
  const IconComponent = (LucideIcons as any)[name];
  if (!IconComponent) return null;
  return <IconComponent className={className} />;
};

const ProjectsSection = () => {
  const enabledProjects = siteConfig.projects.filter((project) => project.enabled);

  return (
    <section className="py-16 px-4 section-reveal">
      <div className="max-w-4xl mx-auto">
        {/* Section title */}
        <h2 className="font-orbitron text-3xl md:text-4xl font-bold text-center text-foreground mb-12 text-glow">
          Projects:
        </h2>

        {/* Projects grid */}
        <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-3 gap-4 md:gap-6">
          {enabledProjects.map((project, index) => (
            <a
              key={index}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="project-card aspect-square p-6 flex flex-col items-center justify-center gap-3 group"
              style={{
                animationDelay: `${index * 100}ms`,
              }}
            >
              <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/30 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <DynamicIcon 
                  name={project.icon} 
                  className="w-8 h-8 text-primary" 
                />
              </div>
              <span className="font-rajdhani text-sm text-muted-foreground text-center opacity-0 group-hover:opacity-100 transition-opacity">
                {project.name}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
