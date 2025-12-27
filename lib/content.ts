import config from '@/content/config.json';

export type ContentConfig = typeof config;

export function getContent(): ContentConfig {
  return config;
}

export function getHeroContent() {
  return config.hero;
}

export function getAboutContent() {
  return config.about;
}

export function getServicesContent() {
  return config.services;
}

export function getContactContent() {
  return config.contact;
}

export function getSocialContent() {
  return config.social;
}

export function getCloudinaryConfig() {
  return config.cloudinary;
}

