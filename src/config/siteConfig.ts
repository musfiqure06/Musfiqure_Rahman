// ========================================
// SITE CONFIGURATION - EDIT ALL CONTENT HERE
// ========================================

export const siteConfig = {
  // ===== PROFILE INFORMATION =====
  profile: {
    name: "Musfiqure Rahman",
    tagline: "Technophile • Programmer • Web Developer",
    bio: "Curious learner and passionate programmer, turning curiosity into innovative tech solutions.",
    greeting: "Hi, I'm Rahman.",
    avatar: "/src/assets/avatar.png", // Replace with your image path
    verified: true,
  },

  // ===== SOCIAL LINKS =====
  // Set enabled: false to hide any link
  socialLinks: [
    { name: "LinkedIn", icon: "Linkedin", url: "https://www.linkedin.com/in/md-musfiqure-rahman-4a68ba378?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app", enabled: true },
    { name: "Instagram", icon: "Instagram", url: "https://www.instagram.com/musfiqure06?igsh=ZGRjYXE1eDhtMXVj", enabled: true },
    { name: "Facebook", icon: "Facebook", url: "https://www.facebook.com/share/1VdVSxwc1n/", enabled: true },
    { name: "GitHub", icon: "Github", url: "https://github.com/musfiqure06", enabled: true },
    { name: "X (Twitter)", icon: "Twitter", url: "https://x.com/Musfiqure_06", enabled: true },
    { name: "Threads", icon: "AtSign", url: "https://www.threads.com/@musfiqure06", enabled: true },
    { name: "WhatsApp", icon: "MessageCircle", url: "https://wa.me/+880 1778-375642", enabled: true },
    { name: "YouTube", icon: "Youtube", url: "https://youtube.com/", enabled: true },
    { name: "Telegram", icon: "Send", url: "https://t.me/musfiqure006", enabled: true },
    { name: "Mail", icon: "Mail", url: "musfiqurerahman06@gmail.com", enabled: true },
    { name: "Phone", icon: "Phone", url: "tel:+880 1778375642", enabled: true },
    { name: "Website", icon: "Globe", url: "https://musfiqure06.github.io/new-portfolio/", enabled: true },
    { name: "Discord", icon: "MessageSquare", url: "https://discord.com/", enabled: true },
    { name: "Messenger", icon: "MessagesSquare", url: "https://m.me/", enabled: true },
    { name: "ChatBot", icon: "Bot", url: "#", enabled: true },
    { name: "Spotify", icon: "Music", url: "https://spotify.com/", enabled: true },
    { name: "Coming Soon", icon: "Loader", url: "#", enabled: true },
    { name: "Coming Soon", icon: "Loader", url: "#", enabled: true },
  ],

  // ===== PROJECTS =====
  projects: [
    {
      name: "Spotify Clone",
      icon: "Music",
      url: "#",
      description: "Music streaming app",
      enabled: true,
    },
    {
      name: "Money Manager",
      icon: "DollarSign",
      url: "#",
      description: "Finance tracking app",
      enabled: true,
    },
    {
      name: "PDF Tools",
      icon: "FileText",
      url: "#",
      description: "PDF manipulation tools",
      enabled: true,
    },
    {
      name: "Image Gallery",
      icon: "Image",
      url: "#",
      description: "Photo gallery app",
      enabled: true,
    },
    {
      name: "Coming Soon",
      icon: "Loader",
      url: "#",
      description: "New project",
      enabled: true,
    },
    {
      name: "Coming Soon",
      icon: "Loader",
      url: "#",
      description: "New project",
      enabled: true,
    },
  ],

  // ===== NAVIGATION =====
  navigation: {
    messageButton: { text: "Message", url: "#message" },
    portfolioButton: { text: "Portfolio", url: "https://musfiqure06.github.io/new-portfolio/" },
    scrollDownText: "Scroll Down",
  },

  // ===== FOOTER =====
  footer: {
    showLastDeploy: true,
    copyrightText: "© 2024 All Rights Reserved",
  },

  // ===== ANIMATIONS (Adjust timing in ms) =====
  animations: {
    matrixRain: {
      enabled: true,
      columns: 30,
      speed: { min: 5, max: 15 }, // seconds
      opacity: { min: 0.3, max: 0.7 },
    },
    customCursor: {
      enabled: true,
    },
    pageLoadDelay: 800, // ms - reduced for snappier experience
    sectionRevealThreshold: 0.1,
  },
};
