import {
  Building2, Home, Store, Ruler, Hammer, HardHat, Sofa, Sun, Layers, PaintRoller, Droplets, Brush,
  FlaskConical, BadgeCheck, Users, ShieldCheck, Briefcase, Handshake, type LucideIcon,
} from "lucide-react";

export const icons: Record<string, LucideIcon> = {
  Building2, Home, Store, Ruler, Hammer, HardHat, Sofa, Sun, Layers, PaintRoller, Droplets, Brush,
  FlaskConical, BadgeCheck, Users, ShieldCheck, Briefcase, Handshake,
};

export function getIcon(name: string): LucideIcon {
  return icons[name] ?? BadgeCheck;
}
