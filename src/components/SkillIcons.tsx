import type { ReactNode } from 'react';

function IconFrame({ children }: { children: ReactNode }) {
  return (
    <span className="tech-chip-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
        {children}
      </svg>
    </span>
  );
}

export function SkillIcon({ name }: { name: string }) {
  const key = name.trim().toLowerCase();

  switch (key) {
    case 'python':
      return (
        <IconFrame>
          <path
            d="M11.9 2.5C8.1 2.5 8.4 4.2 8.4 4.2V6.3H12.1V7H6.8C4.4 7 2.5 8.6 2.5 12C2.5 15.4 4.2 16.9 6.3 16.9H8.1V14.3C8.1 12.1 9.9 10.6 12.1 10.6H15.6C17.2 10.6 18.2 9.5 18.2 8V5.1C18.2 3.5 16.8 2.5 11.9 2.5Z"
            fill="#3776AB"
          />
          <circle cx="10.1" cy="4.8" r="0.85" fill="#060608" />
          <path
            d="M12.1 21.5C15.9 21.5 15.6 19.8 15.6 19.8V17.7H11.9V17H17.2C19.6 17 21.5 15.4 21.5 12C21.5 8.6 19.8 7.1 17.7 7.1H15.9V9.7C15.9 11.9 14.1 13.4 11.9 13.4H8.4C6.8 13.4 5.8 14.5 5.8 16V18.9C5.8 20.5 7.2 21.5 12.1 21.5Z"
            fill="#FFD43B"
          />
          <circle cx="13.9" cy="19.2" r="0.85" fill="#060608" />
        </IconFrame>
      );

    case 'javascript':
      return (
        <IconFrame>
          <rect x="2.5" y="2.5" width="19" height="19" rx="2.5" fill="#F7DF1E" />
          <path
            d="M10.5 10.2V16.4C10.5 17.9 9.7 18.6 8.3 18.6C7.4 18.6 6.8 18.2 6.4 17.5"
            stroke="#111111"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M17.8 11.2C17.3 10.5 16.5 10.2 15.5 10.2C14.1 10.2 13.3 11 13.3 12C13.3 13 14.1 13.5 15.5 13.9C17 14.3 17.9 14.9 17.9 16.2C17.9 17.6 16.8 18.5 15.2 18.5C13.9 18.5 13 18 12.4 17.1"
            stroke="#111111"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </IconFrame>
      );

    case 'react':
      return (
        <IconFrame>
          <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.7" stroke="#61DAFB" strokeWidth="1.4" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.7"
            transform="rotate(60 12 12)"
            stroke="#61DAFB"
            strokeWidth="1.4"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.7"
            transform="rotate(120 12 12)"
            stroke="#61DAFB"
            strokeWidth="1.4"
          />
        </IconFrame>
      );

    case 'sql':
      return (
        <IconFrame>
          <ellipse cx="12" cy="6" rx="7.5" ry="2.7" stroke="#60A5FA" strokeWidth="1.6" />
          <path
            d="M4.5 6V12C4.5 13.5 7.9 14.7 12 14.7C16.1 14.7 19.5 13.5 19.5 12V6"
            stroke="#60A5FA"
            strokeWidth="1.6"
          />
          <path
            d="M4.5 12V18C4.5 19.5 7.9 20.7 12 20.7C16.1 20.7 19.5 19.5 19.5 18V12"
            stroke="#60A5FA"
            strokeWidth="1.6"
          />
        </IconFrame>
      );

    case 'html5':
      return (
        <IconFrame>
          <path
            d="M4 3H20L18.5 18.6L12 21L5.5 18.6L4 3Z"
            fill="#E34F26"
          />
          <path
            d="M15.8 7.2H8.4L8.7 10.6H15.4L14.9 15.6L12 16.5L9.1 15.6L8.9 13.4"
            stroke="#FFFFFF"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </IconFrame>
      );

    case 'css3':
      return (
        <IconFrame>
          <path
            d="M4 3H20L18.5 18.6L12 21L5.5 18.6L4 3Z"
            fill="#2965F1"
          />
          <path
            d="M8.3 7.3H15.7L15.4 10.5H9.6L9.9 13.2H15.1L14.7 15.7L12 16.5L9.3 15.7"
            stroke="#FFFFFF"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </IconFrame>
      );

    case 'bootstrap':
      return (
        <IconFrame>
          <rect x="3" y="3.5" width="18" height="17" rx="3.5" fill="#7952B3" />
          <path
            d="M9 7.2H12.7C14.1 7.2 15 8 15 9.3C15 10.3 14.4 11 13.5 11.3C14.7 11.6 15.4 12.5 15.4 13.8C15.4 15.4 14.3 16.5 12.5 16.5H9V7.2Z"
            stroke="#FFFFFF"
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
          <line x1="9.2" y1="11.6" x2="13.5" y2="11.6" stroke="#FFFFFF" strokeWidth="1.5" />
        </IconFrame>
      );

    case 'css grid & flexbox':
      return (
        <IconFrame>
          <rect x="3" y="3" width="8" height="8" rx="1.2" stroke="#38BDF8" strokeWidth="1.5" />
          <rect x="13" y="3" width="8" height="5" rx="1.2" stroke="#38BDF8" strokeWidth="1.5" />
          <rect x="3" y="13" width="8" height="8" rx="1.2" stroke="#38BDF8" strokeWidth="1.5" />
          <rect
            x="13"
            y="10.5"
            width="8"
            height="10.5"
            rx="1.2"
            fill="rgba(56, 189, 248, 0.22)"
            stroke="#38BDF8"
            strokeWidth="1.5"
          />
        </IconFrame>
      );

    case 'responsive ui':
      return (
        <IconFrame>
          <rect x="2.5" y="4.5" width="14.5" height="11" rx="1.5" stroke="#D4D4D8" strokeWidth="1.5" />
          <path d="M7.5 18.5H12.5" stroke="#D4D4D8" strokeWidth="1.5" strokeLinecap="round" />
          <rect
            x="15"
            y="8.5"
            width="6.5"
            height="11"
            rx="1.3"
            fill="#060608"
            stroke="#6B85FF"
            strokeWidth="1.5"
          />
        </IconFrame>
      );

    case 'font awesome':
      return (
        <IconFrame>
          <path
            d="M5 4V20M5 5.5H18L15.8 9.2L18 13H5"
            stroke="#539BF5"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="5" cy="3.5" r="1.3" fill="#539BF5" />
        </IconFrame>
      );

    case 'custom svg':
      return (
        <IconFrame>
          <path
            d="M12 3L19 10L14.5 19.5H9.5L5 10L12 3Z"
            stroke="#BDF71B"
            strokeWidth="1.55"
            strokeLinejoin="round"
          />
          <line x1="12" y1="3" x2="12" y2="11" stroke="#BDF71B" strokeWidth="1.4" />
          <circle cx="12" cy="11.5" r="1.6" fill="#BDF71B" />
        </IconFrame>
      );

    case 'django':
      return (
        <IconFrame>
          <rect x="2.5" y="2.5" width="19" height="19" rx="3" fill="#0F3A2A" stroke="#44B78B" strokeWidth="1.2" />
          <path
            d="M11 6.8V15.6C9.6 15.8 7.5 15.7 7.5 13.3C7.5 11.4 8.8 10.6 10.9 10.8"
            stroke="#44B78B"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <path
            d="M15.6 10.8V15.8C15.6 17.5 14.7 18.2 13.4 18.4"
            stroke="#44B78B"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <circle cx="15.6" cy="7.7" r="1.15" fill="#44B78B" />
        </IconFrame>
      );

    case 'django rest framework':
      return (
        <IconFrame>
          <rect x="2.5" y="4.5" width="19" height="15" rx="2.2" stroke="#EF4444" strokeWidth="1.6" />
          <path d="M8.5 9L5.8 12L8.5 15" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15.5 9L18.2 12L15.5 15" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="13" y1="8.5" x2="11" y2="15.5" stroke="#EF4444" strokeWidth="1.6" strokeLinecap="round" />
        </IconFrame>
      );

    case 'fastapi':
      return (
        <IconFrame>
          <circle cx="12" cy="12" r="9.5" fill="#05998B" />
          <path d="M13 6L8.2 12.8H11.8L11 18L15.8 11.2H12.2L13 6Z" fill="#060608" />
        </IconFrame>
      );

    case 'rest apis':
      return (
        <IconFrame>
          <path d="M4 9H19M15.5 5.5L19 9L15.5 12.5" stroke="#6B85FF" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M20 15H5M8.5 11.5L5 15L8.5 18.5" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </IconFrame>
      );

    case 'sqlalchemy':
      return (
        <IconFrame>
          <path
            d="M8.5 4H15.5M10 4V9.2L5.2 17.5C4.7 18.4 5.3 19.5 6.3 19.5H17.7C18.7 19.5 19.3 18.4 18.8 17.5L14 9.2V4"
            stroke="#F87171"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M7.5 15H16.5" stroke="#F87171" strokeWidth="1.5" strokeLinecap="round" />
        </IconFrame>
      );

    case 'jwt':
      return (
        <IconFrame>
          <line x1="12" y1="3" x2="12" y2="21" stroke="#F43F5E" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="4.5" y1="7.5" x2="19.5" y2="16.5" stroke="#D946EF" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="19.5" y1="7.5" x2="4.5" y2="16.5" stroke="#38BDF8" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="12" cy="12" r="2.3" fill="#060608" />
        </IconFrame>
      );

    case 'oauth2':
      return (
        <IconFrame>
          <path
            d="M12 2.8L19 5.8V11.2C19 15.8 16 19.4 12 21C8 19.4 5 15.8 5 11.2V5.8L12 2.8Z"
            stroke="#34D399"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <rect x="9" y="11" width="6" height="4.8" rx="1" fill="#34D399" />
          <path d="M10.2 11V9.5C10.2 8.5 11 7.8 12 7.8C13 7.8 13.8 8.5 13.8 9.5V11" stroke="#34D399" strokeWidth="1.5" />
        </IconFrame>
      );

    case 'jinja2':
      return (
        <IconFrame>
          <path
            d="M8.5 6C7 6 6.5 7 6.5 8.5V10.5C6.5 11.4 5.8 12 5 12C5.8 12 6.5 12.6 6.5 13.5V15.5C6.5 17 7 18 8.5 18"
            stroke="#F87171"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M15.5 6C17 6 17.5 7 17.5 8.5V10.5C17.5 11.4 18.2 12 19 12C18.2 12 17.5 12.6 17.5 13.5V15.5C17.5 17 17 18 15.5 18"
            stroke="#F87171"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="12" r="1.4" fill="#FFFFFF" />
        </IconFrame>
      );

    case 'mysql':
      return (
        <IconFrame>
          <path
            d="M4.5 16.5C5.2 11.5 9.2 6.8 14.8 6.5C16.8 6.4 18.2 7.3 19.2 8.8C16.5 9.2 15.1 10.6 14.4 12.6C16.2 12.2 18.2 12.8 19.5 14.5C17 15.2 15.6 16.4 14.5 18.2C13 15.5 10.5 14.4 7.8 15.2L4.5 16.5Z"
            stroke="#0094B8"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="15.8" cy="8.3" r="0.9" fill="#F29111" />
        </IconFrame>
      );

    case 'sql modeling':
      return (
        <IconFrame>
          <rect x="3" y="4" width="7" height="5.5" rx="1" stroke="#60A5FA" strokeWidth="1.5" />
          <rect x="14" y="4" width="7" height="5.5" rx="1" stroke="#60A5FA" strokeWidth="1.5" />
          <rect x="8.5" y="14.5" width="7" height="5.5" rx="1" stroke="#BDF71B" strokeWidth="1.5" />
          <path d="M6.5 9.5V12.5H17.5V9.5M12 12.5V14.5" stroke="rgba(255,255,255,0.65)" strokeWidth="1.4" />
        </IconFrame>
      );

    case 'git':
      return (
        <IconFrame>
          <path
            d="M12 2.4L21.6 12L12 21.6L2.4 12L12 2.4Z"
            fill="#F05032"
          />
          <line x1="9.5" y1="8.2" x2="9.5" y2="15.8" stroke="#FFFFFF" strokeWidth="1.6" />
          <path d="M9.5 10.5L14.5 14.5" stroke="#FFFFFF" strokeWidth="1.6" />
          <circle cx="9.5" cy="8.2" r="1.5" fill="#FFFFFF" />
          <circle cx="9.5" cy="15.8" r="1.5" fill="#FFFFFF" />
          <circle cx="14.5" cy="14.5" r="1.5" fill="#FFFFFF" />
        </IconFrame>
      );

    case 'github':
      return (
        <IconFrame>
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2.5C6.75 2.5 2.5 6.75 2.5 12C2.5 16.2 5.22 19.76 9 21.02C9.48 21.1 9.65 20.81 9.65 20.56C9.65 20.33 9.64 19.57 9.64 18.76C7 19.33 6.44 17.64 6.44 17.64C6.01 16.54 5.38 16.25 5.38 16.25C4.52 15.66 5.45 15.67 5.45 15.67C6.4 15.74 6.9 16.65 6.9 16.65C7.75 18.1 9.12 17.68 9.67 17.44C9.75 16.83 10 16.41 10.27 16.17C8.16 15.93 5.95 15.12 5.95 11.49C5.95 10.46 6.32 9.61 6.92 8.95C6.82 8.71 6.5 7.74 7.01 6.44C7.01 6.44 7.8 6.19 9.62 7.42C10.38 7.21 11.19 7.1 12 7.1C12.81 7.1 13.62 7.21 14.38 7.42C16.2 6.19 16.99 6.44 16.99 6.44C17.5 7.74 17.18 8.71 17.08 8.95C17.68 9.61 18.05 10.46 18.05 11.49C18.05 15.13 15.83 15.93 13.72 16.16C14.06 16.45 14.36 17.03 14.36 17.92C14.36 19.2 14.35 20.22 14.35 20.56C14.35 20.82 14.52 21.11 15 21.02C18.78 19.76 21.5 16.2 21.5 12C21.5 6.75 17.25 2.5 12 2.5Z"
            fill="#FFFFFF"
          />
        </IconFrame>
      );

    case 'requests':
      return (
        <IconFrame>
          <path d="M3.5 8.5H17.5L14 5" stroke="#38BDF8" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M20.5 15.5H6.5L10 19" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="19.5" cy="8.5" r="1.5" fill="#38BDF8" />
        </IconFrame>
      );

    case 'pillow':
      return (
        <IconFrame>
          <rect x="3" y="4.5" width="18" height="15" rx="2" stroke="#A78BFA" strokeWidth="1.6" />
          <path d="M4.5 16.5L9.5 11.2L13.2 15L15.8 12.2L19.5 16.5" stroke="#A78BFA" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="8.5" cy="8.5" r="1.3" fill="#BDF71B" />
        </IconFrame>
      );

    case 'railradar api':
      return (
        <IconFrame>
          <rect x="6" y="7" width="12" height="11" rx="2.5" stroke="#F59E0B" strokeWidth="1.6" />
          <rect x="8.5" y="9.5" width="7" height="3.5" rx="0.8" fill="rgba(245, 158, 11, 0.3)" stroke="#F59E0B" strokeWidth="1.2" />
          <path d="M7.5 4.2C10.2 2.6 13.8 2.6 16.5 4.2" stroke="#F59E0B" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M8.5 18L6.5 21M15.5 18L17.5 21" stroke="#F59E0B" strokeWidth="1.6" strokeLinecap="round" />
        </IconFrame>
      );

    case 'nominatim geocoding':
      return (
        <IconFrame>
          <circle cx="12" cy="12" r="6.5" stroke="#34D399" strokeWidth="1.6" />
          <path d="M12 2.5V6M12 18V21.5M2.5 12H6M18 12H21.5" stroke="#34D399" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="12" cy="12" r="2.1" fill="#34D399" />
        </IconFrame>
      );

    case 'osrm routing api':
      return (
        <IconFrame>
          <circle cx="6" cy="17.5" r="2.3" stroke="#60A5FA" strokeWidth="1.6" />
          <circle cx="18" cy="6.5" r="2.3" fill="#BDF71B" />
          <path
            d="M8.2 17.5H13.5C15.5 17.5 16.5 16.2 15.8 14.3L14.2 10.5C13.6 8.8 14.5 6.8 15.8 6.5"
            stroke="#60A5FA"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </IconFrame>
      );

    case 'openstreetmap':
      return (
        <IconFrame>
          <path
            d="M12 3.2C8.4 3.2 5.5 6.1 5.5 9.7C5.5 14.3 12 20.8 12 20.8C12 20.8 18.5 14.3 18.5 9.7C18.5 6.1 15.6 3.2 12 3.2Z"
            stroke="#7EBC6F"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="9.6" r="2.4" fill="#7EBC6F" />
        </IconFrame>
      );

    case 'google oauth 2.0':
      return (
        <IconFrame>
          <path
            d="M20.2 12.2C20.2 11.5 20.1 10.9 20 10.3H12V13.8H16.6C16.4 14.9 15.7 15.9 14.7 16.5V18.8H17.7C19.4 17.2 20.2 14.9 20.2 12.2Z"
            fill="#4285F4"
          />
          <path
            d="M12 20.5C14.3 20.5 16.3 19.7 17.7 18.8L14.7 16.5C13.9 17 13 17.3 12 17.3C9.8 17.3 7.9 15.8 7.2 13.8H4.1V16.2C5.6 18.9 8.6 20.5 12 20.5Z"
            fill="#34A853"
          />
          <path
            d="M7.2 13.8C7 13.2 6.9 12.6 6.9 12C6.9 11.4 7 10.8 7.2 10.2V7.8H4.1C3.4 9.1 3.1 10.5 3.1 12C3.1 13.5 3.4 14.9 4.1 16.2L7.2 13.8Z"
            fill="#FBBC05"
          />
          <path
            d="M12 6.7C13.3 6.7 14.4 7.1 15.3 8L17.8 5.5C16.3 4.1 14.3 3.5 12 3.5C8.6 3.5 5.6 5.1 4.1 7.8L7.2 10.2C7.9 8.2 9.8 6.7 12 6.7Z"
            fill="#EA4335"
          />
        </IconFrame>
      );

    case 'generative ai':
      return (
        <IconFrame>
          <path
            d="M10.5 3L12.1 7.9L17 9.5L12.1 11.1L10.5 16L8.9 11.1L4 9.5L8.9 7.9L10.5 3Z"
            fill="#BDF71B"
          />
          <path
            d="M18 14L18.9 16.6L21.5 17.5L18.9 18.4L18 21L17.1 18.4L14.5 17.5L17.1 16.6L18 14Z"
            fill="#6B85FF"
          />
        </IconFrame>
      );

    case 'data science & analytics':
      return (
        <IconFrame>
          <rect x="4" y="13" width="3.2" height="7" rx="0.8" fill="#6B85FF" />
          <rect x="10.4" y="9" width="3.2" height="11" rx="0.8" fill="#6B85FF" />
          <rect x="16.8" y="4.5" width="3.2" height="15.5" rx="0.8" fill="#BDF71B" />
        </IconFrame>
      );

    default:
      return (
        <IconFrame>
          <circle cx="12" cy="12" r="5.5" stroke="#6B85FF" strokeWidth="1.6" />
          <circle cx="12" cy="12" r="2" fill="#FFFFFF" />
        </IconFrame>
      );
  }
}
