import React from 'react';

// KRA/Tax Services Icon
export const KRAXIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2"/>
    <path d="M7 12H17M7 8H17M7 16H12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <circle cx="17" cy="16" r="2" fill="currentColor"/>
  </svg>
);

// eCitizen/Government Icon
export const ECitizenIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2L3 7V17L12 22L21 17V7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
    <path d="M12 22V12M12 12L3 7M12 12L21 7" stroke="currentColor" strokeWidth="2"/>
  </svg>
);

// NTSA/Transport Icon
export const NTSAIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="1" y="6" width="22" height="12" rx="2" stroke="currentColor" strokeWidth="2"/>
    <circle cx="6" cy="18" r="2" stroke="currentColor" strokeWidth="2"/>
    <circle cx="18" cy="18" r="2" stroke="currentColor" strokeWidth="2"/>
    <path d="M1 10H23" stroke="currentColor" strokeWidth="2"/>
    <rect x="4" y="8" width="4" height="3" rx="1" fill="currentColor"/>
  </svg>
);

// Business/Corporate Icon
export const BusinessIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 21H21M3 7V21M21 7V21M6 7V3H18V7M6 11H10M14 11H18M6 15H10M14 15H18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <rect x="9" y="3" width="6" height="4" stroke="currentColor" strokeWidth="2"/>
  </svg>
);

// Software/Code Icon
export const SoftwareIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M16 18L22 12L16 6M8 6L2 12L8 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M14 4L10 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

// Academic/Education Icon
export const AcademicIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2L2 8L12 14L22 8L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
    <path d="M6 12V18L12 22L18 18V12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M22 8V16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <circle cx="22" cy="18" r="2" fill="currentColor"/>
  </svg>
);

// Land/Housing Icon
export const LandIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 21H21M5 21V9L12 3L19 9V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M9 21V15H15V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <rect x="8" y="8" width="3" height="3" rx="1" stroke="currentColor" strokeWidth="2"/>
  </svg>
);

// Education/Financial Portal Icon
export const PortalIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="2" y="4" width="20" height="16" rx="2" stroke="currentColor" strokeWidth="2"/>
    <path d="M2 8H22" stroke="currentColor" strokeWidth="2"/>
    <circle cx="5" cy="6" r="1" fill="currentColor"/>
    <circle cx="8" cy="6" r="1" fill="currentColor"/>
    <rect x="5" y="11" width="6" height="4" rx="1" stroke="currentColor" strokeWidth="1.5"/>
    <rect x="13" y="11" width="6" height="4" rx="1" stroke="currentColor" strokeWidth="1.5"/>
  </svg>
);

// Utility/Electricity Icon
export const UtilityIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M13 2L4 14H12L11 22L20 10H12L13 2Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
  </svg>
);

// Legal/Compliance Icon
export const LegalIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2L3 6V12C3 17.5 7 21 12 22C17 21 21 17.5 21 12V6L12 2Z" stroke="currentColor" strokeWidth="2"/>
    <path d="M9 12L11 14L15 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Certificate/Document Icon
export const CertificateIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="3" y="3" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="2"/>
    <path d="M3 7H21" stroke="currentColor" strokeWidth="2"/>
    <circle cx="17" cy="19" r="3" stroke="currentColor" strokeWidth="2"/>
    <path d="M17 22V24" stroke="currentColor" strokeWidth="2"/>
    <path d="M7 11H13M7 14H11" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

// Kenya Flag Colors Accent
export const KenyaAccentIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="2" y="4" width="20" height="16" rx="2" stroke="currentColor" strokeWidth="2"/>
    <path d="M2 8H22" stroke="#006600" strokeWidth="3"/>
    <path d="M2 16H22" stroke="#BB0000" strokeWidth="3"/>
    <path d="M12 8V16M2 12H22" stroke="black" strokeWidth="2"/>
  </svg>
);

// Category icon mapping
export const categoryIconMap: Record<string, React.FC<{ className?: string }>> = {
  'tax-kra-services': KRAXIcon,
  'ecitizen-ntsa-services': ECitizenIcon,
  'business-legal-compliance': BusinessIcon,
  'software-web-development': SoftwareIcon,
  'academic-project-services': AcademicIcon,
  'land-housing-immigration': LandIcon,
  'education-financial-portals': PortalIcon,
  'utility-everyday-services': UtilityIcon,
};

export default categoryIconMap;
