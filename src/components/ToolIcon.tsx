import {
  ArrowLeftRight,
  CalendarDays,
  CaseSensitive,
  ClipboardCheck,
  FileStack,
  FileText,
  GraduationCap,
  Minimize2,
  Percent,
  Receipt,
  Scaling,
  Type,
  Wrench,
} from 'lucide-react';

interface ToolIconProps {
  name: string;
  className?: string;
}

export function ToolIcon({ name, className = 'w-5 h-5' }: ToolIconProps) {
  switch (name) {
    case 'Percent':
      return <Percent className={className} />;
    case 'CalendarDays':
      return <CalendarDays className={className} />;
    case 'Receipt':
      return <Receipt className={className} />;
    case 'GraduationCap':
      return <GraduationCap className={className} />;
    case 'ClipboardCheck':
      return <ClipboardCheck className={className} />;
    case 'FileText':
      return <FileText className={className} />;
    case 'Type':
      return <Type className={className} />;
    case 'Minimize2':
      return <Minimize2 className={className} />;
    case 'Scaling':
      return <Scaling className={className} />;
    case 'CaseSensitive':
      return <CaseSensitive className={className} />;
    case 'ArrowLeftRight':
      return <ArrowLeftRight className={className} />;
    case 'FileStack':
      return <FileStack className={className} />;
    default:
      return <Wrench className={className} />;
  }
}
