import React, { useState } from 'react'
import { Mail, Lock, ArrowRight,Eye,EyeOff } from 'lucide-react'
import axios from "axios"
import { useNavigate } from 'react-router-dom'

function Login() {
  const navigate = useNavigate();
  const [showError, setShowError] = useState(false)
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showPassword,setShowPassword] = useState(false)
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })

  const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return regex.test(email)
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prevData) => ({
      ...prevData,
      [name]: value
    }))

    if (showError) {
      setShowError(false)
      setError('')
    }
  }

  const handleSubmit = async(e) => {
    e.preventDefault()

    if (!formData.email.trim() || !formData.password.trim()) {
      setShowError(true)
      setError('Fill in your email and password')
      return
    }

    if (!validateEmail(formData.email.trim())) {
      setShowError(true)
      setError('Please enter a valid email address')
      return
    }

    setShowError(false)
    setError('')
    setIsSubmitting(true)

    // http://localhost:8080/api/admin  

try {
  const response = await axios.post("https://success-interior-design-1.onrender.com/api/admin",{
    email:formData.email.trim(),
    password:formData.password.trim()
  },
)
  
  const token = response.data?.token
  if(!token){
    throw new Error("No token received!");
  }
localStorage.setItem('adminToken',token)
console.log(token);
navigate("/add")

} catch (error) {
  setShowError(true);
  setError(error.response?.data?.message || "Uh Oh! you can't Login. Your crendentials is wrong.")
 
  
}finally{
  setIsSubmitting(false)
}

  
  }

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col justify-center items-center px-4 py-10">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl border border-slate-200/80 p-6 sm:p-8 transition-all duration-300 hover:shadow-2xl">
        <div className="flex justify-center mb-6">
          <span className="bg-[#031853] text-white px-8 py-2 text-lg font-bold rounded-full tracking-wide shadow-sm">
            Login
          </span>
        </div>

        {/* Error Banner */}
        <div
          className={`overflow-hidden transition-all duration-300 ease-out ${
            showError ? 'max-h-16 opacity-100 mb-5' : 'max-h-0 opacity-0 mb-0'
          }`}
        >
          <div className="w-full py-2.5 px-4 flex items-center justify-center bg-red-500/10 border border-red-500/40 text-red-600 text-center rounded-xl font-semibold text-sm animate-pulse">
            <p>{error}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          {/* Email Input */}
          <div className="group">
            <label
              htmlFor="email"
              className="block text-sm font-semibold text-slate-700 mb-1.5 transition-colors duration-200 group-focus-within:text-[#031853]"
            >
              Email Address
            </label>
            <div className="relative flex items-center">
              <Mail className="w-5 h-5 text-slate-400 absolute left-3.5 pointer-events-none transition-colors duration-200 group-focus-within:text-[#031853]" />
              <input
                id="email"
                name="email"
                type="email"
                placeholder="e.g. sarah@example.com"
                value={formData.email}
                onChange={handleChange}
                className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-300 bg-slate-50/60 text-slate-900 placeholder-slate-400 outline-none transition-all duration-200 focus:bg-white focus:border-[#031853] focus:ring-4 focus:ring-[#031853]/10"
              />
            </div>
          </div>

          {/* Password Input */}
          <div className="group">
            <label
              htmlFor="password"
              className="block text-sm font-semibold text-slate-700 mb-1.5 transition-colors duration-200 group-focus-within:text-[#031853]"
            >
              Password
            </label>
            <div className="relative flex items-center">
              <Lock className="w-5 h-5 text-slate-400 absolute left-3.5 pointer-events-none transition-colors duration-200 group-focus-within:text-[#031853]" />
              <input
                id="password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                className="w-full pl-11 pr-12 py-3 rounded-xl border border-slate-300 bg-slate-50/60 text-slate-900 placeholder-slate-400 outline-none transition-all duration-200 focus:bg-white focus:border-[#031853] focus:ring-4 focus:ring-[#031853]/10"
              />
              <button
      type="button"
      onClick={() => setShowPassword((prev) => !prev)}
      aria-label={showPassword ? 'Hide password' : 'Show password'}
      className="absolute right-3.5 text-slate-400 hover:text-[#031853] transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer"
    >
      {showPassword ? (
        <Eye className="w-5 h-5 transition-transform duration-200" />
      ) : (
        <EyeOff className="w-5 h-5 transition-transform duration-200" />
      )}
    </button>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="group/btn w-full bg-[#031853] hover:bg-blue-950 disabled:opacity-70 text-[#FFBD00] font-extrabold text-base py-3.5 px-6 rounded-2xl shadow-lg flex items-center justify-center gap-3 transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          >
            <span>{isSubmitting ? 'Signing in...' : 'Login'}</span>
            <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover/btn:translate-x-1" />
          </button>
        </form>
      </div>
    </div>
  )
}

export default Login