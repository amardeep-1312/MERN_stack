import React from 'react';
import { MdPostAdd } from "react-icons/md";

import { FaReadme } from "react-icons/fa";
import { motion } from "framer-motion";
function Card({data, reference}) {
  return (
    <motion.div  drag dragConstraints={reference} className="relative w-60 h-72 rounded-[20px] bg-zinc-600 text-amber-50 p-5 overflow-hidden">
      <MdPostAdd size={24} />
      <p className="text-sm leading-tight mt-5 font-semibold">
        {data.desc}
      </p>
      
      
      <div className="absolute bottom-0 left-0 bg-green-800 w-full h-20 flex items-center space-x-4 space-y-1 justify-center">
        <span className="text-white text-sm">read more</span>
        <FaReadme />
      </div>
    </motion.div>
  );
}

export default Card;
