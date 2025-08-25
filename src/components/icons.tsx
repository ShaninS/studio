import type { SVGProps } from 'react';

export const Logo = (props: SVGProps<SVGSVGElement>) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
      <path d="M12 15.5V11a2 2 0 0 1 2-2h0a2 2 0 0 0-2-2" />
      <path d="M10 9h4" />
      <path d="M12 15.5a2.5 2.5 0 0 0-5 0V17" />
    </svg>
  );
  
