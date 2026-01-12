import * as LucideIcons from 'lucide-react';
import { siteConfig } from '@/config/siteConfig';

// Dynamic icon component
const DynamicIcon = ({ name, className }: { name: string; className?: string }) => {
  const IconComponent = (LucideIcons as any)[name];
  if (!IconComponent) return null;
  return <IconComponent className={className} />;
};

const SocialLinks = () => {
  const enabledLinks = siteConfig.socialLinks.filter((link) => link.enabled);

  return (
    <section className="py-16 px-4 section-reveal">
      <div className="max-w-4xl mx-auto">
        {/* Section title */}
        <h2 className="font-orbitron text-3xl md:text-4xl font-bold text-center text-foreground mb-12 text-glow">
          Social Links:
        </h2>

        {/* Social grid */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
          {enabledLinks.map((link, index) => (
            <a
              key={index}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              title={link.name}
              className="social-card aspect-square p-4 group"
              style={{
                animationDelay: `${index * 50}ms`,
              }}
            >
              <DynamicIcon 
                name={link.icon} 
                className="w-8 h-8 text-primary group-hover:scale-110 transition-transform duration-300" 
              />
              {/* Tooltip */}
              <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap font-rajdhani">
                {link.name}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialLinks;
