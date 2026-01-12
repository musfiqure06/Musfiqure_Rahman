import { ChevronUp } from 'lucide-react';
import { siteConfig } from '@/config/siteConfig';
import avatarImage from '@/assets/avatar.png';
const FloatingNav = () => {
  const { profile, footer } = siteConfig;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Get current date/time for last deploy
  const now = new Date();
  const formattedDate = now.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  const formattedTime = now.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50">
      <div className="floating-nav mx-4 mb-4 md:mx-auto md:max-w-2xl rounded-2xl px-6 py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Profile mini */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary/50">
              <img
                src={avatarImage}
                alt={profile.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="hidden sm:block">
              <p className="font-orbitron text-sm font-semibold text-foreground">
                {profile.name}
              </p>
            </div>
          </div>

          {/* Scroll to top button */}
          <button
            onClick={scrollToTop}
            className="w-10 h-10 rounded-full bg-primary/20 border border-primary/50 flex items-center justify-center hover:bg-primary/30 transition-colors group"
            aria-label="Scroll to top"
          >
            <ChevronUp className="w-5 h-5 text-primary group-hover:scale-110 transition-transform" />
          </button>

          {/* Last deploy info */}
          {footer.showLastDeploy && (
            <div className="hidden md:block text-right">
              <p className="font-rajdhani text-xs text-muted-foreground">
                Last DEPLOY: {formattedDate}
              </p>
              <p className="font-rajdhani text-xs text-muted-foreground">
                at {formattedTime} GMT+6
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FloatingNav;
