import { icons, type LucideProps } from 'lucide-react';

interface Props extends LucideProps {
  name: keyof typeof icons | string;
}

/**
 * Renders a lucide icon by name. Used WITHOUT a client: directive so Astro
 * renders it to static inline SVG at build time (zero JS shipped).
 */
export default function Icon({ name, ...props }: Props) {
  const LucideIcon = icons[name as keyof typeof icons];
  if (!LucideIcon) return null;
  return <LucideIcon {...props} />;
}
