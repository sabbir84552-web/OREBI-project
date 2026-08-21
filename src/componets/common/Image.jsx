import React from 'react'

const Image = ({IMGsrc,ALTIMg,className}) => {
  return ( 
    <>
    <img src={IMGsrc} className={`${className}`} alt={ALTIMg} />
    </>
  )
}

export default Image