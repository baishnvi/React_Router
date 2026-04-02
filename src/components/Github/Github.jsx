import React from 'react'
import { useLoaderData } from 'react-router-dom'

function Github() {
    const data = useLoaderData()

  return (
    <div className='m-4 bg-yellow-100 text-gray-800 p-6 rounded-xl'>

      <h1 className='text-3xl font-bold text-center mb-6'>
        Github followers: {data.followers}
      </h1>

      {/* Flex Container */}
      <div className='flex items-center gap-6'>

        {/* Image */}
        <img 
          src={data.avatar_url} 
          alt="Git picture" 
          className='w-64 h-64 rounded-xl object-cover'
        />

        {/* Paragraph */}
        <p className='text-xl font-semibold leading-relaxed'>
          My GitHub showcases a variety of projects ranging from interactive web apps to
          utility tools. Each repository highlights my approach to clean code,
          modular architecture, and problem-solving skills. I actively participate in 
          collaborative projects and continuously learn emerging technologies.
        </p>

      </div>
    </div>
  )
}

export default Github

export const githubInfoLoader = async () => {
    const response = await fetch('https://api.github.com/users/baishnvi')
    return response.json()
}