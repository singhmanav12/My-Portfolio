import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { FaAws } from 'react-icons/fa';
import {
  SiCoursera,
  SiDocker,
  SiGooglecloud,
  SiHackerrank,
  SiKubernetes,
  SiLinuxfoundation,
  SiPostgresql,
  SiPython,
  SiUdemy,
} from 'react-icons/si';

interface IssuerLogoProps {
  issuer: string;
  title?: string;
  logoUrl?: string;
  size?: number;
}

export const IssuerLogo: React.FC<IssuerLogoProps> = ({
  issuer,
  title = '',
  logoUrl,
  size = 20,
}) => {
  if (logoUrl) {
    return (
      <img
        src={logoUrl}
        alt={`${issuer} logo`}
        className="w-6 h-6 object-contain rounded-sm"
      />
    );
  }

  const text = `${issuer} ${title}`.toLowerCase();

  if (text.includes('microsoft') || text.includes('azure')) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        aria-label="Microsoft"
        role="img"
      >
        <rect x="2" y="2" width="9.2" height="9.2" fill="#F25022" rx="0.8" />
        <rect x="12.8" y="2" width="9.2" height="9.2" fill="#7FBA00" rx="0.8" />
        <rect x="2" y="12.8" width="9.2" height="9.2" fill="#00A4EF" rx="0.8" />
        <rect x="12.8" y="12.8" width="9.2" height="9.2" fill="#FFB900" rx="0.8" />
      </svg>
    );
  }

  if (text.includes('datacom')) {
    return (
      <svg
        width={size + 2}
        height={size + 2}
        viewBox="0 0 24 24"
        fill="none"
        aria-label="Datacom"
        role="img"
      >
        <rect width="24" height="24" rx="5" fill="#00529B" />
        <path
          d="M7 6.5h4.8c3.6 0 5.7 2.1 5.7 5.5s-2.1 5.5-5.7 5.5H7V6.5zm2.8 2.4v6.2h1.9c2 0 3-1.1 3-3.1s-1-3.1-3-3.1H9.8z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  if (text.includes('aws') || text.includes('amazon web services')) {
    return <FaAws size={size} className="text-[#FF9900]" />;
  }
  if (text.includes('google')) {
    return <SiGooglecloud size={size} className="text-[#4285F4]" />;
  }
  if (text.includes('coursera')) {
    return <SiCoursera size={size} className="text-[#0056D2]" />;
  }
  if (text.includes('udemy')) {
    return <SiUdemy size={size} className="text-[#A435F0]" />;
  }
  if (text.includes('hackerrank')) {
    return <SiHackerrank size={size} className="text-[#00EA64]" />;
  }
  if (text.includes('linux')) {
    return <SiLinuxfoundation size={size} className="text-[#009BEE]" />;
  }
  if (text.includes('docker')) {
    return <SiDocker size={size} className="text-[#2496ED]" />;
  }
  if (text.includes('kubernetes')) {
    return <SiKubernetes size={size} className="text-[#326CE5]" />;
  }
  if (text.includes('python')) {
    return <SiPython size={size} className="text-[#3776AB]" />;
  }
  if (text.includes('postgresql')) {
    return <SiPostgresql size={size} className="text-[#336791]" />;
  }

  return <ShieldCheck size={size - 2} className="text-[#0ea5e9]" />;
};
