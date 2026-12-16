import {
  Globe,
  Smartphone,
  Building2,
  ShoppingCart,
  PenTool,
  Cloud,
  Target,
  Users,
  MessageSquare,
  ShieldCheck,
  FileCheck,
  Wrench,
  Code2,
  Settings2,
  Sparkles,
  Layers,
} from 'lucide-react';

const iconMap = {
  Globe,
  Smartphone,
  Building2,
  ShoppingCart,
  PenTool,
  Cloud,
  Target,
  Users,
  MessageSquare,
  ShieldCheck,
  FileCheck,
  Wrench,
  Code2,
  Settings2,
  Sparkles,
  Layers,
};

// Renders a Lucide icon from its string name stored in siteData.js.
export default function Icon({ name, className = 'h-6 w-6' }) {
  const LucideIcon = iconMap[name] || Globe;
  return <LucideIcon className={className} strokeWidth={1.8} />;
}
