import { siteConfig } from '@/config/siteConfig';

const BioSection = () => {
  const { profile } = siteConfig;

  return (
    <section className="py-16 px-4 section-reveal">
      <div className="max-w-2xl mx-auto text-center">
        {/* Greeting */}
        <h2 className="font-orbitron text-4xl md:text-5xl font-bold text-foreground mb-6 text-glow-strong">
          {profile.greeting}
        </h2>
        
        {/* Bio text */}
        <p className="font-rajdhani text-xl text-muted-foreground leading-relaxed">
          {profile.bio}
        </p>
        
        {/* Decorative line */}
        <div className="mt-10 flex items-center justify-center gap-4">
          <div className="h-px w-20 bg-gradient-to-r from-transparent to-primary" />
          <div className="w-3 h-3 rounded-full bg-primary animate-glow-pulse" />
          <div className="h-px w-20 bg-gradient-to-l from-transparent to-primary" />
        </div>
      </div>
    </section>
  );
};

export default BioSection;
