import React from "react";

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
