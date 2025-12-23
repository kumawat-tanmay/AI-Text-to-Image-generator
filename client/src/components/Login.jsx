import React, { useContext, useEffect, useState } from 'react'
import { assets } from '../assets/assets'
import { AppContext } from '../context/AppContext'
import {motion} from 'framer-motion'
import axios from 'axios'
import { toast } from 'react-toastify'


const Login = () => {

    const [state, setState] = useState('Login')

    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')


    const {setShowLogin, backend_url, setToken, setUser} = useContext(AppContext)

    const onSubmitHandler = async (e)=>{
        e.preventDefault()

        try {
            
            if(state === 'Login'){
                const {data} = await axios.post(backend_url + '/api/user/login', {email, password})
                
                if(data.success){
                    setToken(data.token)
                    setUser(data.user)
                    localStorage.setItem('token', data.token)
                    setShowLogin(false)
                }
                else{
                    toast.error(data.message)
                }
            }
            else{
                const {data} = await axios.post(backend_url + '/api/user/register', {name, email, password})
                
                if(data.success){
                    setToken(data.token)
                    setUser(data.user)
                    localStorage.setItem('token', data.token)
                    setShowLogin(false)
                }
                else{
                    toast.error(data.message)
                }
            }

        } catch (error) {
            toast.error(error.message)
        }
    }

    useEffect(()=>{
        document.body.style.overflow = 'hidden';
        return ()=>{
            document.body.style.overflow = 'unset';
        }
    }, [])

  return (
    <div className=' fixed top-0 left-0 right-0 bottom-0 z-10 backdrop-blur-sm bg-black/30 flex justify-center items-center'>
        <motion.form
        onSubmit={onSubmitHandler}

        initial={{opacity:0.2, y:50}}
        transition={{duration:0.3}}
        whileInView={{opacity:1, y:0}}
        viewport={{once:true}} 
        className=' relative bg-white p-10 rounded-xl text-slate-700'>
            <h1 className='text-center text-2xl text-neutral-700 font-medium'>{state}</h1>
            <p className=' text-sm'>Welcome back! Please sign in to continue</p>
            
            { state !== 'Login' && <div className=' border px-6 py-2 flex items-center  rounded-full mt-5'>
                <img src={assets.profile_icon} className='h-6' alt="" />
                <input
                value={name}
                onChange={e=>setName(e.target.value)}
                className=' outline-none' 
                type="text" placeholder='Enter your full name' required />
            </div>}

            <div className=' border px-6 py-2 flex items-center gap-2 rounded-full mt-5'>
                <img src={assets.email_icon}  alt="" />
                <input
                value={email}
                onChange={e=>setEmail(e.target.value)}
                className=' outline-none' 
                type='email' placeholder=' Enter your email ' required />
            </div>
            <div className=' border px-6 py-2 flex items-center gap-2 rounded-full mt-5'>
                <img src={assets.lock_icon}  alt="" />
                <input
                value={password}
                onChange={e=>setPassword(e.target.value)}
                className=' outline-none' 
                type='password' placeholder=' Enter your password' required />
            </div>

            <p className=' text-sm text-blue-600 my-4 cursor-pointer'>Forget Password?</p>
            <button className=' bg-blue-600 w-full text-white py-2 rounded-full active:scale-75 transition-all duration-300'>{state == 'Login' ? 'Login' : 'Create Account'}</button>
        
            { state == 'Login' ? <p className=' text-center mt-5'>Don't have an account? 
                    <span
                    onClick={()=>setState('Sign Up')}
                    className=' text-blue-600 cursor-pointer'> Sign Up</span>
                </p>
        
               : <p className=' text-center mt-5'>Already have an account? 
                    <span
                    onClick={()=>setState('Login')} 
                    className=' text-blue-600 cursor-pointer'> Login</span>
                </p>
            }
            <img src={assets.cross_icon} 
            onClick={()=>setShowLogin(false)} 
            className='hover:bg-gray-300 p-2 active:scale-75 transition-all duration-300 absolute top-5 right-5 cursor-pointer' alt="" />
        </motion.form>
    </div>
  )
}

export default Login