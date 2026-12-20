import { Bot, BrainCircuit, Code2, Globe, Monitor } from 'lucide-react';
import type { CourseIconName } from '../data/courses';

interface CourseIconProps {
  name: CourseIconName;
  className?: string;
}

export function CourseIcon({ name, className = 'h-5 w-5' }: CourseIconProps) {
  switch (name) {
    case 'Bot':
      return <Bot className={className} aria-hidden="true" />;
    case 'BrainCircuit':
      return <BrainCircuit className={className} aria-hidden="true" />;
    case 'Code2':
      return <Code2 className={className} aria-hidden="true" />;
    case 'Globe':
      return <Globe className={className} aria-hidden="true" />;
    case 'Monitor':
      return <Monitor className={className} aria-hidden="true" />;
  }
}
