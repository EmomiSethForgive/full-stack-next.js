'use client';

import React, { useState } from 'react';

export default function Statistique({ state, unevaleur, unite }) {
  const [statevalue, setStatevalue] = useState(unevaleur);

  return (
    <div className='flex justify-between'>
      <p className='font-bold'>{state}:</p>
      <div className='flex'>
        <div
          className='cursor-pointer'
          onClick={() => {
            setStatevalue(statevalue - 1);
          }}
        >
          ⏪
        </div>
        <p className='mx-2'>{statevalue} {unite}</p>
        <div
          className='cursor-pointer'
          onClick={() => {
            setStatevalue(statevalue + 1);
          }}
        >
          ⏩
        </div>
      </div>
    </div>
  );
}
