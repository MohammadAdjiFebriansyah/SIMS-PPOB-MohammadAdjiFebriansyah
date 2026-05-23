import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { Pencil, AtSign, User } from 'lucide-react'

import Navbar from '../components/Navbar'
import api from '../api/axios'
import { logout } from '../features/auth/authSlice'
import defaultProfile from '../assets/Profile Photo.png'

function Account() {
  const [profile, setProfile] = useState({})
  const [isEdit, setIsEdit] = useState(false)

  const dispatch = useDispatch()
  const navigate = useNavigate()

  useEffect(() => {
    getProfile()
  }, [])

  const getProfile = async () => {
    try {
      const response = await api.get('/profile')
      setProfile(response.data.data)
    } catch (error) {
      console.error(error)
    }
  }

  const handleUpdate = async () => {
    try {
      await api.put('/profile/update', {
        first_name: profile.first_name,
        last_name: profile.last_name,
      })

      toast.success('Profile berhasil diupdate')
      setIsEdit(false)
    } catch (error) {
      toast.error('Gagal update profile')
    }
  }

  const handleImage = async (e) => {
    const file = e.target.files[0]
    if (!file) return

    if (file.size > 100000) {
      return toast.error('Ukuran foto maksimum 100kb')
    }

    const formData = new FormData()
    formData.append('file', file)

    try {
      await api.put('/profile/image', formData)
      toast.success('Foto berhasil diupdate')
      getProfile()
    } catch (error) {
      toast.error('Gagal upload foto')
    }
  }

  const handleLogout = () => {
    dispatch(logout())
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-white">

      <Navbar />

      <div className="max-w-3xl mx-auto p-6">
        <div className="p-8 text-center">

          <div className="relative w-fit mx-auto">
            <img
              src={
                profile.profile_image &&
                !profile.profile_image.includes('/null')
                  ? profile.profile_image
                  : defaultProfile
              }
              alt="profile"
              className="
                w-28 h-28 rounded-full
                object-cover border-4
                border-red-100 shadow
              "
            />
            <label className="
              absolute bottom-2 right-2
              bg-white p-2 rounded-full
              shadow cursor-pointer hover:bg-gray-100
            ">
              <Pencil size={16} />
              <input
                type="file"
                accept="image/*"
                onChange={handleImage}
                className="hidden"
              />
            </label>
          </div>

          <h1 className="text-2xl font-bold mt-4">
            {profile.first_name} {profile.last_name}
          </h1>

          <div className="mt-6 space-y-4 text-left">

            <div>
              <h1 className="mb-2 text-sm font-bold">Email</h1>
              <div className="relative">
                <AtSign
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  type="email"
                  value={profile.email || ''}
                  disabled
                  className="border rounded-sm p-3 pl-12 w-full bg-gray-100 text-gray-500"
                />
              </div>
            </div>

            <div>
              <h1 className="mb-2 text-sm font-bold">Nama Depan</h1>
              <div className="relative">
                <User
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  type="text"
                  value={profile.first_name || ''}
                  disabled={!isEdit}
                  onChange={(e) =>
                    setProfile({ ...profile, first_name: e.target.value })
                  }
                  placeholder="Nama Depan"
                  className={`
                    border rounded-sm p-3 pl-12 w-full outline-none
                    focus:ring-2 focus:ring-red-200 focus:border-red-500
                    ${isEdit ? 'border-gray-300' : 'bg-gray-100 text-gray-500'}
                  `}
                />
              </div>
            </div>

            <div>
              <h1 className="mb-2 text-sm font-bold">Nama Belakang</h1>
              <div className="relative">
                <User
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  type="text"
                  value={profile.last_name || ''}
                  disabled={!isEdit}
                  onChange={(e) =>
                    setProfile({ ...profile, last_name: e.target.value })
                  }
                  placeholder="Nama Belakang"
                  className={`
                    border rounded-sm p-3 pl-12 w-full outline-none
                    focus:ring-2 focus:ring-red-200 focus:border-red-500
                    ${isEdit ? 'border-gray-300' : 'bg-gray-100 text-gray-500'}
                  `}
                />
              </div>
            </div>

          </div>

          <div className="mt-6 flex flex-col gap-3">
            {!isEdit ? (
              <>
                <button
                  onClick={() => setIsEdit(true)}
                  className="bg-red-500 hover:bg-red-600 text-white py-3 rounded-sm transition"
                >
                  Edit Profile
                </button>
                <button
                  onClick={handleLogout}
                  className="
                    border border-red-500 text-red-500
                    hover:bg-red-50 py-3 rounded-sm transition
                  "
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={handleUpdate}
                  className="bg-red-500 hover:bg-red-600 text-white py-3 rounded-sm transition"
                >
                  Simpan
                </button>
                <button
                  onClick={() => setIsEdit(false)}
                  className="
                    border border-red-500 text-red-500
                    hover:bg-red-50 py-3 rounded-sm transition
                  "
                >
                  Batalkan
                </button>
              </>
            )}
          </div>

        </div>
      </div>

    </div>
  )
}

export default Account