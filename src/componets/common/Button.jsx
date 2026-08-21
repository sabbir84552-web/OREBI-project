import React from 'react'

const Button = ({btnText,className}) => {
  return (
    <>
     <button className={`bg-blue-400 py-3 px-5 rounded-lg hover:bg-gray-500 hover:text-white text-[20px] ${className}`}>{btnText}</button>
    </>
  )
}

export default Button