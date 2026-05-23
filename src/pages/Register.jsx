import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { AtSign, Lock, User } from 'lucide-react'
import toast from 'react-hot-toast'

import api from '../api/axios'
import logo from '../assets/logo.png'
import loginImage from '../assets/Illustrasi Login.png'

function Register() {
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm()

  const password = watch('password')

  const onSubmit = async (data) => {
    try {
      await api.post('/registration', {
        email: data.email,
        first_name: data.first_name,
        last_name: data.last_name,
        password: data.password,
      })

      toast.success('Registrasi berhasil')
      navigate('/login')
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registrasi gagal')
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

          <h2 className="text-3xl font-bold text-center mb-4">
            Lengkapi data untuk membuat akun
          </h2>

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
            <p className="text-red-500 text-xs mb-2 ml-1">{errors.email.message}</p>
          )}

          {/* Nama Depan */}
          <div className="relative mb-1 mt-3">
            <User
              size={20}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              placeholder="Nama depan"
              className={`
                border p-3 pl-11 rounded-lg w-full outline-none
                focus:ring-2 focus:ring-red-200 focus:border-red-500
                ${errors.first_name ? 'border-red-400' : 'border-gray-300'}
              `}
              {...register('first_name', {
                required: 'Nama depan wajib diisi',
              })}
            />
          </div>
          {errors.first_name && (
            <p className="text-red-500 text-xs mb-2 ml-1">{errors.first_name.message}</p>
          )}

          {/* Nama Belakang */}
          <div className="relative mb-1 mt-3">
            <User
              size={20}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              placeholder="Nama belakang"
              className={`
                border p-3 pl-11 rounded-lg w-full outline-none
                focus:ring-2 focus:ring-red-200 focus:border-red-500
                ${errors.last_name ? 'border-red-400' : 'border-gray-300'}
              `}
              {...register('last_name', {
                required: 'Nama belakang wajib diisi',
              })}
            />
          </div>
          {errors.last_name && (
            <p className="text-red-500 text-xs mb-2 ml-1">{errors.last_name.message}</p>
          )}

          {/* Password */}
          <div className="relative mb-1 mt-3">
            <Lock
              size={20}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="password"
              placeholder="Buat password"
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
            <p className="text-red-500 text-xs mb-2 ml-1">{errors.password.message}</p>
          )}

          {/* Konfirmasi Password */}
          <div className="relative mb-1 mt-3">
            <Lock
              size={20}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="password"
              placeholder="Konfirmasi password"
              className={`
                border p-3 pl-11 rounded-lg w-full outline-none
                focus:ring-2 focus:ring-red-200 focus:border-red-500
                ${errors.confirm_password ? 'border-red-400' : 'border-gray-300'}
              `}
              {...register('confirm_password', {
                required: 'Konfirmasi password wajib diisi',
                validate: (val) =>
                  val === password || 'Konfirmasi password tidak sama',
              })}
            />
          </div>
          {errors.confirm_password && (
            <p className="text-red-500 text-xs mb-2 ml-1">{errors.confirm_password.message}</p>
          )}

          <button
            type="submit"
            className="
              bg-red-500 hover:bg-red-600 transition
              text-white w-full p-3 rounded-lg mt-5
            "
          >
            Registrasi
          </button>

          <p className="text-center mt-6 text-gray-600">
            Sudah punya akun?
            <Link to="/login" className="text-red-500 font-semibold ml-1">
              Login di sini
            </Link>
          </p>

        </form>

      </div>

      <div className="hidden md:block h-screen">
        <img src={loginImage} alt="register" className="w-full h-full object-cover" />
      </div>

    </div>
  )
}

export default Register