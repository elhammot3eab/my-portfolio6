import {
  Hash, Braces, Coffee, Cpu, FileCode2, Code2, Palette, Layers, Boxes, Network, GitBranch,
  Database, Workflow, Mic, MessageCircle, Users, Crown, ClipboardList, Lightbulb, Presentation,
  Sparkles, Briefcase, Heart, CalendarDays,
} from 'lucide-react';

const ICONS = {
  hash: Hash,
  braces: Braces,
  coffee: Coffee,
  cpu: Cpu,
  js: FileCode2,
  code: Code2,
  palette: Palette,
  layers: Layers,
  boxes: Boxes,
  network: Network,
  git: GitBranch,
  database: Database,
  workflow: Workflow,
  mic: Mic,
  message: MessageCircle,
  users: Users,
  crown: Crown,
  clipboard: ClipboardList,
  bulb: Lightbulb,
  presentation: Presentation,
  sparkles: Sparkles,
  briefcase: Briefcase,
  heart: Heart,
  calendar: CalendarDays,
};

export const getIcon = (key) => ICONS[key] || Sparkles;
