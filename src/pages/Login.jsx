import { useForm } from 'react-hook-form'
import { useDispatch } from 'react-redux'
import { useNavigate, Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import { AtSign, Lock } from 'lucide-react'

import loginImage from '../assets/Illustrasi Login.png'
import logo from '../assets/logo.png'
import api from '../api/axios'
import { loginSuccess } from '../features/auth/authSlice'

function Login() {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm()

  const onSubmit = async (data) => {
    try {
      const response = await api.post('/login', data)
      const token = response.data.data.token

      dispatch(loginSuccess(token))
      toast.success('Login berhasil')
      navigate('/')
    } catch (error) {
      toast.error(error.response?.data?.message || 'Login gagal')
    }
  }

  return (
    <div className="min-h-screen grid md:grid-cols-2">

      <div className="flex items-center justify-center p-10 bg-white">

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="w-full max-w-md"
        >

          <div className="flex justify-center mb-8">
            <div className="flex items-center gap-3">
              <img src={logo} alt="logo" className="w-12 h-12 object-contain" />
              <h1 className="text-2xl font-bold text-gray-800">SIMS PPOB</h1>
            </div>
          </div>

          <h1 className="text-3xl font-bold text-center mb-5">
            Masuk atau buat akun untuk memulai
          </h1>

          {/* Email */}
          <div className="relative mb-1">
            <AtSign
              size={20}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="email"
              placeholder="Masukkan email anda"
              className={`
                border p-3 pl-11 rounded-lg w-full outline-none
                focus:ring-2 focus:ring-red-200 focus:border-red-500
                ${errors.email ? 'border-red-400' : 'border-gray-300'}
              `}
              {...register('email', {
                required: 'Email wajib diisi',
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: 'Format email tidak valid',
                },
              })}
            />
          </div>
          {errors.email && (
            <p className="text-red-500 text-xs mb-3 ml-1">{errors.email.message}</p>
          )}

          {/* Password */}
          <div className="relative mb-1 mt-3">
            <Lock
              size={20}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="password"
              placeholder="Masukkan password anda"
              className={`
                border p-3 pl-11 rounded-lg w-full outline-none
                focus:ring-2 focus:ring-red-200 focus:border-red-500
                ${errors.password ? 'border-red-400' : 'border-gray-300'}
              `}
              {...register('password', {
                required: 'Password wajib diisi',
                minLength: {
                  value: 8,
                  message: 'Password minimal 8 karakter',
                },
              })}
            />
          </div>
          {errors.password && (
            <p className="text-red-500 text-xs mb-3 ml-1">{errors.password.message}</p>
          )}

          <button
            type="submit"
            className="bg-red-500 hover:bg-red-600 transition text-white w-full p-3 rounded-lg mt-4"
          >
            Masuk
          </button>

          <p className="text-center mt-6 text-gray-600">
            Belum punya akun?
            <Link to="/register" className="text-red-500 font-semibold ml-1">
              Registrasi di sini
            </Link>
          </p>

        </form>

      </div>

      <div className="hidden md:block h-screen">
        <img src={loginImage} alt="login" className="w-full h-full object-cover" />
      </div>

    </div>
  )
}

export default Login