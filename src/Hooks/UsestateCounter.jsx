import React, { useState } from 'react'


function UsestateCounter() {
   const[count,countupdater] =useState(0)
  return (
    <div>
      <button onClick={()=>countupdater(count+1)}>Count{count}</button>
    </div>
  )
}

export default UsestateCounter
