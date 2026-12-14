import {
  Building2,
  Cable,
  Cloud,
  Compass,
  Fingerprint,
  GitMerge,
  HardDrive,
  KeyRound,
  Layers,
  MonitorPlay,
  Network,
  PhoneCall,
  Radio,
  Server,
  ShieldAlert,
  ShieldCheck,
  Video,
  Wifi,
  Wrench,
} from "lucide-react";

const ICON_MAP = {
  Cable,
  Network,
  Wifi,
  Radio,
  Server,
  HardDrive,
  Cloud,
  Layers,
  ShieldCheck,
  ShieldAlert,
  Video,
  KeyRound,
  Fingerprint,
  PhoneCall,
  MonitorPlay,
  Building2,
  Wrench,
  Compass,
  GitMerge,
};

function ServiceIcon({ name, className = "h-5 w-5", strokeWidth = 1.6 }) {
  const IconComponent = ICON_MAP[name] || Network;
  return <IconComponent className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
}

export default ServiceIcon;
