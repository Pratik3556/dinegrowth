import type { IconName } from '../data/dinegrowthData';

interface IconProps {
  name: IconName;
  className?: string;
}

export function Icon({ name, className = 'icon' }: IconProps) {
  switch (name) {
    case 'website':
      return (
        <svg
          aria-hidden="true"
          className={className}
          focusable="false"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect height="16" rx="2" width="18" x="3" y="4" />
          <path d="M3 9h18M7 6.5h.01M10 6.5h.01M8 13l-2 2 2 2m8-4 2 2-2 2m-3-5-2 6" />
        </svg>
      );
    case 'location':
      return (
        <svg
          aria-hidden="true"
          className={className}
          focusable="false"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      );
    case 'whatsapp':
      return (
        <svg
          aria-hidden="true"
          className={className}
          focusable="false"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8z" />
          <path d="M8 12h.01M12 12h.01M16 12h.01" />
        </svg>
      );
    case 'reservations':
      return (
        <svg
          aria-hidden="true"
          className={className}
          focusable="false"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect height="16" rx="2" width="18" x="3" y="5" />
          <path d="M16 3v4M8 3v4M3 10h18m-13 5 2 2 4-4" />
        </svg>
      );
    case 'marketing':
      return (
        <svg
          aria-hidden="true"
          className={className}
          focusable="false"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M3 3v18h18M7 15l4-4 4 3 6-7m-5 0h5v5" />
        </svg>
      );
    case 'retention':
      return (
        <svg
          aria-hidden="true"
          className={className}
          focusable="false"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0l-1 1-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z" />
        </svg>
      );
  }
}
