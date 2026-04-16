import React from 'react'

const StepCard = ({ number, title, description }) => {
  return (
    <div className="bg-[#19191f] rounded-3xl p-10 flex flex-col items-center text-center gap-6 border border-gray-800 hover:border-[#a78bf9]/50 transition-colors group">
      <div className="w-16 h-16 bg-[#272432] rounded-2xl flex items-center justify-center border border-[#957fcb]/30 group-hover:bg-[#a78bf9] transition-all duration-300">
        <span className="text-2xl font-bold text-[#a78bf9] group-hover:text-black">{number}</span>
      </div>
      <div>
        <h3 className="text-2xl font-bold mb-4">{title}</h3>
        <p className="text-gray-400 text-lg leading-relaxed">{description}</p>
      </div>
    </div>
  )
}

export default StepCard
