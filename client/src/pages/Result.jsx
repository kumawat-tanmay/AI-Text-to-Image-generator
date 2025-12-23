import React, { useContext, useState } from 'react'
import { assets } from '../assets/assets'
import {motion} from 'framer-motion'
import {AppContext} from '../context/AppContext'

const Result = () => {

  const [image, setImage] = useState(assets.sample_img_2)
  const [isImageLoaded, setIsImageLoaded] = useState(false)
  const [loading, setLoading] = useState(false)
  const [input, setInput] = useState('')

  const {generateImage} = useContext(AppContext)

  const onSubmitHandler = async (e)=>{
    e.preventDefault()
    setLoading(true)

    if(input){
      const image = await generateImage(input)

      if(image){
        setIsImageLoaded(true)
        setImage(image)
      }
    }
    setLoading(false)
  }

  return (
    <motion.form
    initial={{opacity:0.2, y:100}}
    transition={{duration:1}}
    whileInView={{opacity:1, y:0}}
    viewport={{once:true}}
    
    onSubmit={onSubmitHandler} 
    className=' flex flex-col min-h-[90vh] items-center gap-6'>
      <div>
        <div className=' relative'>
          <img src={image} className='max-w-sm rounded' alt="" />
          <span className={` absolute bottom-0 left-0 h-1 bg-blue-700 ${loading ? 'w-full transition-all duration-[10s]' : 'w-0'}`} />
        </div>
        <p className={!loading ? 'hidden' : ''}>Loading......</p>
      </div>
      
      {!isImageLoaded && 
        <div className='h-10 flex w-full max-w-xl bg-neutral-500 text-white text-md p-0.5 mt-7 rounded-full'>
          <input
          value={input}
          onChange={(e)=>setInput(e.target.value)} 
          type="text" placeholder='Describe what you want to generate' 
          className=' placeholder-color  flex-1 bg-transparent outline-none ml-8 max-sm:w-20' />
          <button type='submit'
          className=' bg-zinc-900 px-10 sm:px-16 rounded-full'
            >Generate</button>
        </div>
      }

      {isImageLoaded && 
        <div className=' flex flex-wrap text-md p-0.5 mt-7 items-center justify-center gap-2 rounded-full'>
          <p
          onClick={()=>setIsImageLoaded(false)} 
          className='bg-transparent border border-zinc-900 px-8 py-3 rounded-full cursor-pointer'>
            Generate another</p>
          <a className='bg-zinc-900 px-10 py-3 rounded-full cursor-pointer text-white' 
          href={image}
          download>
            Download</a>
        </div>
      }
    </motion.form>
  )
}

export default Result