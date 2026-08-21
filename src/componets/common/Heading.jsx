import React from 'react'

const Heading = ({as:Tag="h3",tagText,className=''}) => {
  return (
     <>
     <Tag className={`${className} text-gray-500`}>{tagText}</Tag>
     </>
  )
}

export default Heading