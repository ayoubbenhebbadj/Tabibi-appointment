import React, { useState } from 'react'

const Login = () => {
    const [state, setState] = useState('Sign Up')


    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [name, setName] = useState("")

    const onSubmitHandler = async (event) => {
        event.preventDefault()

    }
    return (
        <form className='min-h-[80vh] flex items-center justify-center'>
            <div className='flex flex-col gap-3 m-auto itens-start p-8 min-w-[340px] sm:min-w-96 border rounded-xl text-zinc-600 text-sm shadow-lg'>
                <p className='text-2xl font-semibold' >{state === 'Sign Up' ? 'Create Account' : 'Login'}</p>
                <p>{state === 'Sign Up' ? 'Please Sign Up to continue' : 'Please Login to continue'}</p>
                {
                    state === 'Sign Up' && <div className='w-full'>
                        <p>Full Name</p>
                        <input className='border border-zin-300 rounded w-full p-2 mt-1' type="text" onChange={() => setName(e.target.value)} value={name} />
                    </div>
                }
                <div className='w-full'>
                    <p>Email</p>
                    <input className='border border-zin-300 rounded w-full p-2 mt-1' type="text" onChange={() => setEmail(e.target.value)} value={email} />
                </div>
                <div className='w-full'>
                    <p>Password</p>
                    <input className='border border-zin-300 rounded w-full p-2 mt-1' type="text" onChange={() => setPassword(e.target.value)} value={password} />
                </div>
                <button className='bg-primary text-white w-full py-2 rounded-md text-base  cursor-pointer' type='submit'>{state === 'Sign Up' ? 'Create Account' : 'Login'}</button>
                {
                    state === 'Sign Up' ? (
                        <p>Already have an account? <span className='text-primary cursor-pointer' onClick={() => setState('Login')}>Login</span></p>
                    ) : (
                        <p>Don't have an account? <span className='text-primary cursor-pointer' onClick={() => setState('Sign Up')}>Sign Up</span></p>
                    )
                }
            </div>
        </form>
    )
}

export default Login