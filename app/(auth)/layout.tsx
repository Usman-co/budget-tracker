import React, { ReactNode } from 'react'

const layout = ({children}: {children:ReactNode}) => {
  return (
    <div className='relative flex h-screen w-full justify-center items-center'>
      <div className="mt-12">{children}</div>
    </div>
  )
}

export default layout