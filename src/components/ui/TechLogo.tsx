import {
  Cpu,
  Database,
  Globe,
  KeyRound,
  Lock,
  Network,
  Server,
  Shield,
  Terminal,
  Wrench,
} from 'lucide-react';

interface TechLogoProps {
  name: string;
  size?: 'sm' | 'md';
}

export function TechLogo({ name, size = 'sm' }: TechLogoProps) {
  const box = size === 'md' ? 'h-7 w-7 text-[11px]' : 'h-5 w-5 text-[9px]';
  const iconSize = size === 'md' ? 'h-4 w-4' : 'h-3.5 w-3.5';

  switch (name) {
    case 'TypeScript':
      return (
        <span
          className={`${box} inline-flex shrink-0 items-center justify-center rounded-md bg-[#3178C6] font-mono font-extrabold text-white shadow-sm`}
        >
          TS
        </span>
      );
    case 'JavaScript':
    case 'Vanilla JS':
      return (
        <span
          className={`${box} inline-flex shrink-0 items-center justify-center rounded-md bg-[#F7DF1E] font-mono font-extrabold text-slate-950 shadow-sm`}
        >
          JS
        </span>
      );
    case 'PHP':
    case 'Custom PHP MVC':
      return (
        <span
          className={`${box} inline-flex shrink-0 items-center justify-center rounded-md bg-[#777BB4] font-mono font-bold text-white shadow-sm`}
        >
          PHP
        </span>
      );
    case 'HTML5':
      return (
        <span
          className={`${box} inline-flex shrink-0 items-center justify-center rounded-md bg-[#E34F26] font-mono font-extrabold text-white shadow-sm`}
        >
          H5
        </span>
      );
    case 'CSS3':
      return (
        <span
          className={`${box} inline-flex shrink-0 items-center justify-center rounded-md bg-[#1572B6] font-mono font-extrabold text-white shadow-sm`}
        >
          C3
        </span>
      );
    case 'SCSS':
      return (
        <span
          className={`${box} inline-flex shrink-0 items-center justify-center rounded-md bg-[#CC6699] font-mono font-bold text-white shadow-sm`}
        >
          S
        </span>
      );
    case 'React.js':
      return (
        <svg viewBox="0 0 24 24" className={`${iconSize} shrink-0 text-[#61DAFB]`} fill="none">
          <circle cx="12" cy="12" r="2.2" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" stroke="currentColor" strokeWidth="1.6" />
          <ellipse
            cx="12"
            cy="12"
            rx="10"
            ry="4.2"
            stroke="currentColor"
            strokeWidth="1.6"
            transform="rotate(60 12 12)"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="10"
            ry="4.2"
            stroke="currentColor"
            strokeWidth="1.6"
            transform="rotate(120 12 12)"
          />
        </svg>
      );
    case 'Next.js':
      return (
        <span
          className={`${box} inline-flex shrink-0 items-center justify-center rounded-full border border-white/30 bg-black font-mono font-bold text-white`}
        >
          N
        </span>
      );
    case 'Tailwind CSS':
      return (
        <svg viewBox="0 0 24 24" className={`${iconSize} shrink-0 text-[#38BDF8]`} fill="currentColor">
          <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C13.39 10.84 14.53 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.16 14.47 6 12 6Zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.39 16.84 9.53 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.16 9.47 12 7 12Z" />
        </svg>
      );
    case 'Node.js':
      return (
        <svg viewBox="0 0 24 24" className={`${iconSize} shrink-0 text-[#5FA04E]`} fill="currentColor">
          <path d="M12 1.8 3 7v10l9 5.2 9-5.2V7l-9-5.2Zm0 2.3 6.8 3.9v7.8L12 19.7l-6.8-3.9V8L12 4.1Z" />
        </svg>
      );
    case 'Express.js':
      return (
        <span
          className={`${box} inline-flex shrink-0 items-center justify-center rounded-md border border-white/25 bg-slate-800 font-mono font-bold text-slate-100`}
        >
          EX
        </span>
      );
    case 'GraphQL':
      return (
        <svg viewBox="0 0 24 24" className={`${iconSize} shrink-0 text-[#E535AB]`} fill="none" stroke="currentColor" strokeWidth="1.7">
          <polygon points="12 2.5 20.5 7.3 20.5 16.7 12 21.5 3.5 16.7 3.5 7.3" />
          <polygon points="12 2.5 20.5 16.7 3.5 16.7" />
        </svg>
      );
    case 'PostgreSQL':
      return <Database className={`${iconSize} shrink-0 text-[#4169E1]`} />;
    case 'MySQL':
    case 'SQL':
      return <Database className={`${iconSize} shrink-0 text-[#00758F]`} />;
    case 'MongoDB':
      return (
        <svg viewBox="0 0 24 24" className={`${iconSize} shrink-0 text-[#47A248]`} fill="currentColor">
          <path d="M12.4 2.2c-.2-.3-.6-.3-.8 0C9.4 5.5 7 9.1 7 13.2c0 3.2 1.9 5.8 4.4 6.7v2.1h1.2v-2.1c2.5-.9 4.4-3.5 4.4-6.7 0-4.1-2.4-7.7-4.6-11Z" />
        </svg>
      );
    case 'Prisma ORM':
      return (
        <svg viewBox="0 0 24 24" className={`${iconSize} shrink-0 text-[#5A67D8]`} fill="currentColor">
          <path d="M21.4 17.6 13.2 2.5a1.3 1.3 0 0 0-2.3 0L3.4 15.8a1.3 1.3 0 0 0 .1 1.4l3.8 5.2c.4.5 1.1.7 1.7.4l11.6-3.7c.8-.3 1.2-1.1.8-1.5Z" />
        </svg>
      );
    case 'Strapi':
      return (
        <span
          className={`${box} inline-flex shrink-0 items-center justify-center rounded-md bg-[#4945FF] font-mono font-bold text-white`}
        >
          ST
        </span>
      );
    case 'Sanity':
      return (
        <span
          className={`${box} inline-flex shrink-0 items-center justify-center rounded-md bg-[#F03E2F] font-mono font-bold text-white`}
        >
          SN
        </span>
      );
    case 'Headless Architecture':
    case 'REST APIs':
      return <Globe className={`${iconSize} shrink-0 text-cyan-300`} />;
    case 'OWASP Top 10':
    case 'Secure Coding':
      return <Shield className={`${iconSize} shrink-0 text-amber-300`} />;
    case 'JWT':
    case 'JWT & RBAC':
    case 'RBAC':
      return <KeyRound className={`${iconSize} shrink-0 text-rose-300`} />;
    case 'Git':
      return (
        <span
          className={`${box} inline-flex shrink-0 items-center justify-center rounded-md bg-[#F05032] font-mono font-bold text-white`}
        >
          Git
        </span>
      );
    case 'GitHub':
      return (
        <svg viewBox="0 0 24 24" className={`${iconSize} shrink-0 text-white`} fill="currentColor">
          <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.04 11.04 0 0 1 5.78 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
        </svg>
      );
    case 'Linux':
      return <Terminal className={`${iconSize} shrink-0 text-amber-300`} />;
    case 'XAMPP':
    case 'phpMyAdmin':
    case 'Agile':
      return <Wrench className={`${iconSize} shrink-0 text-orange-300`} />;
    case 'LAN/Wi-Fi':
    case 'IP Config':
    case 'Networking / IP Config':
      return <Network className={`${iconSize} shrink-0 text-cyan-300`} />;
    case 'Onity KCS':
      return <Lock className={`${iconSize} shrink-0 text-emerald-300`} />;
    case 'PMS':
    case 'POS':
    case 'Microsoft Outlook':
    case 'System Admin':
      return <Server className={`${iconSize} shrink-0 text-indigo-300`} />;
    default:
      return <Cpu className={`${iconSize} shrink-0 text-slate-300`} />;
  }
}
