import React, { useRef } from 'react'
import Card from './Card'
import { motion } from "framer-motion";
function Foreground() {

  const ref = useRef(null);


  const data = [
    {desc: "this is colour of the card that will be display in the foreground"},

   {desc: "this is colour of the card that will be display in the foreground"},

   {desc: "this is colour of the card that will be display in the foreground"},
  ]

  
  
  



  return (
    <div ref={ref} className='fix top-0 left-0 z-[3] w-full h-full bg-zinc-800 flex gap-10 flex-wrap p-5 '>
      {data.map((item, index)=>(
          <Card data={item} reference={ref} />
      ) )}
      
    </div>
  )
}

export default Foreground