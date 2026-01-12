import { BadgeCheck } from 'lucide-react';
import { siteConfig } from '@/config/siteConfig';
import avatarImage from '@/assets/avatar.png';

const ProfileCard = () => {
  const { profile } = siteConfig;

  return (
    <div className="profile-card rounded-3xl p-8 max-w-md mx-auto animate-scale-in">
      {/* Avatar */}
      <div className="flex justify-center mb-6">
        <div className="profile-avatar w-32 h-32 rounded-full overflow-hidden">
          <img
            src={avatarImage}
            alt={profile.name}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Name with verified badge */}
      <div className="text-center mb-4">
        <h1 className="font-orbitron text-3xl font-bold text-foreground inline-flex items-center gap-2 text-glow">
          {profile.name}
          {profile.verified && (
            <span className="verified-badge">
              <BadgeCheck className="w-7 h-7 text-primary fill-primary/20" />
            </span>
          )}
        </h1>
      </div>

      {/* Tagline */}
      <div className="flex justify-center gap-2 mb-6 flex-wrap">
        {profile.tagline.split('•').map((tag, index) => (
          <span key={index} className="tag">
            {tag.trim()}
          </span>
        ))}
      </div>

      {/* CTA Buttons */}
      <div className="flex gap-4 justify-center">
        <a
          href={siteConfig.navigation.messageButton.url}
          className="glow-button px-8 py-3 rounded-full font-rajdhani font-semibold text-primary-foreground flex items-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
          {siteConfig.navigation.messageButton.text}
        </a>
        <a
          href={siteConfig.navigation.portfolioButton.url}
          className="px-8 py-3 rounded-full font-rajdhani font-semibold border border-primary text-primary hover:bg-primary/10 transition-all duration-300 flex items-center gap-2 neon-border"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
          {siteConfig.navigation.portfolioButton.text}
        </a>
      </div>
    </div>
  );
};

export default ProfileCard;
