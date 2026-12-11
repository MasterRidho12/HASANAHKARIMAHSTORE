import React from "react";

export function CowLogoIcon({ className = "w-9 h-9" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Cute rounded badge circle */}
      <circle cx="32" cy="32" r="30" fill="#EFF6FF" stroke="#163A5F" strokeWidth="2.5" />
      {/* Ears */}
      <ellipse cx="14" cy="24" rx="7" ry="4.5" transform="rotate(-18 14 24)" fill="#FFFFFF" stroke="#163A5F" strokeWidth="2.5" />
      <ellipse cx="14" cy="24" rx="3.5" ry="2" transform="rotate(-18 14 24)" fill="#F9A8D4" />
      <ellipse cx="50" cy="24" rx="7" ry="4.5" transform="rotate(18 50 24)" fill="#FFFFFF" stroke="#163A5F" strokeWidth="2.5" />
      <ellipse cx="50" cy="24" rx="3.5" ry="2" transform="rotate(18 50 24)" fill="#F9A8D4" />
      {/* Horns */}
      <path d="M21 16C19.5 11.5 22 8.5 25 10.5C26 11.2 26.2 13.2 25.5 15.5" fill="#FDE68A" stroke="#163A5F" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M43 16C44.5 11.5 42 8.5 39 10.5C38 11.2 37.8 13.2 38.5 15.5" fill="#FDE68A" stroke="#163A5F" strokeWidth="2.2" strokeLinecap="round" />
      {/* Head */}
      <rect x="17" y="15" width="30" height="33" rx="14" fill="#FFFFFF" stroke="#163A5F" strokeWidth="2.5" />
      {/* Cute cow spots */}
      <path d="M18 22C21.5 20 25 22.5 24 27C23.2 30.5 19.5 31 17.5 29.5C17.2 27 17.3 24 18 22Z" fill="#163A5F" />
      <circle cx="41" cy="21" r="3.5" fill="#163A5F" />
      {/* Eyes */}
      <circle cx="25.5" cy="29.5" r="2.5" fill="#163A5F" />
      <circle cx="24.8" cy="28.7" r="0.8" fill="#FFFFFF" />
      <circle cx="38.5" cy="29.5" r="2.5" fill="#163A5F" />
      <circle cx="37.8" cy="28.7" r="0.8" fill="#FFFFFF" />
      {/* Snout */}
      <rect x="19" y="34.5" width="26" height="14.5" rx="7.25" fill="#FBCFE8" stroke="#163A5F" strokeWidth="2.2" />
      {/* Nostrils */}
      <circle cx="26.5" cy="40.5" r="1.7" fill="#163A5F" />
      <circle cx="37.5" cy="40.5" r="1.7" fill="#163A5F" />
      {/* Smile */}
      <path d="M28.5 44.5C30.2 46 33.8 46 35.5 44.5" stroke="#163A5F" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function WhatsAppIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M12.031 2C6.506 2 2.025 6.48 2.025 12.005c0 1.763.46 3.485 1.335 5.004L2 22l5.118-1.342a9.97 9.97 0 0 0 4.913 1.294h.004c5.524 0 10.004-4.48 10.004-10.004C22.039 6.48 17.556 2 12.031 2Zm5.826 14.212c-.246.693-1.43 1.326-1.99 1.408-.506.075-1.147.107-1.85-.117-.427-.136-.975-.317-1.674-.62-2.944-1.271-4.867-4.236-5.014-4.431-.146-.196-1.196-1.592-1.196-3.038 0-1.445.756-2.155 1.024-2.448.268-.293.585-.366.78-.366.195 0 .39.002.561.01.18.009.422-.068.66.504.246.59.832 2.032.905 2.18.073.146.122.317.024.513-.097.196-.146.318-.293.489-.146.171-.307.381-.439.512-.146.146-.299.305-.129.598.171.293.758 1.251 1.628 2.027 1.119.997 2.063 1.307 2.356 1.453.293.147.463.122.634-.074.171-.195.732-.855.927-1.148.195-.293.39-.244.659-.146.268.097 1.708.806 2 .953.293.146.488.22.561.341.073.122.073.708-.173 1.401Z" />
    </svg>
  );
}

export function ShopeeIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M8.5 7V6a3.5 3.5 0 1 1 7 0v1"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M4.5 7.5h15l1 12.2A1.8 1.8 0 0 1 18.7 21.5H5.3a1.8 1.8 0 0 1-1.8-1.8l1-12.2Z"
        fill="currentColor"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M14.2 12.2c-.4-.7-1.2-1-2.1-1-1.1 0-1.9.5-1.9 1.3 0 .9.8 1.2 2 1.4 1.3.2 2.3.7 2.3 1.8 0 1.2-1 2-2.5 2-1.2 0-2.2-.5-2.7-1.4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}
