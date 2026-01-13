import React from 'react';

export default function Buttons({ color, children, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`w-auto h-auto px-2 py-1 mb-2 duration-300 
        border-2 border-neutral-400 rounded-lg hover:opacity-85 
        text-xl hover:border-neutral-800 ${color}`}
    >
      {children}
    </button>
  );
}
  