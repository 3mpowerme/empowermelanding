import { Facebook, Twitter, Linkedin } from "lucide-react";

const icons = {
  facebook: Facebook,
  twitter: Twitter,
  linkedin: Linkedin,
};

export default function SocialIcon({ type, href }) {
  const Icon = icons[type];
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="hover:text-white"
    >
      <Icon className="h-6 w-6" />
    </a>
  );
}
