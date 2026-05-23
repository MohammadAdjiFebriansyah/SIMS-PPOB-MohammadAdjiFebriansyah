import { useEffect, useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'

import api from '../api/axios'
import formatCurrency from '../utils/formatCurrency'

import defaultProfile from '../assets/Profile Photo.png'
import backgroundSaldo from '../assets/Background Saldo.png'

function ProfileBalance({ profile, balance, showBalance, setShowBalance }) {

  return (
    <div className="grid md:grid-cols-2 gap-6 mb-10">

      <div className="p-6">

        <img
          src={
            profile?.profile_image &&
            !profile?.profile_image.includes('/null')
              ? profile.profile_image
              : defaultProfile
          }
          alt="profile"
          className="
            w-20 h-20
            rounded-full
            object-cover
            border-4
            border-red-100
            shadow
          "
        />

        <p className="mt-4 text-gray-500">
          Selamat datang,
        </p>

        <h1 className="text-3xl font-bold mt-1 text-gray-800">
          {profile?.first_name} {profile?.last_name}
        </h1>

      </div>

      <div
        className="w-full max-w-md aspect-[670/161] rounded-2xl p-6 text-white shadow-sm bg-cover bg-center" 
        style={{ backgroundImage: `url(${backgroundSaldo})` }}
      >

        <p className="text-lg opacity-90">
          Saldo Anda
        </p>

        <div className="flex items-center justify-between mt-4">

          <h1 className="text-4xl font-bold">

            {showBalance ? formatCurrency(balance ?? 0) : 'Rp •••••••'}

          </h1>

        </div>

        <p className="mt-6 text-sm opacity-80">

          <button
            onClick={() =>
              setShowBalance(!showBalance)
            }
            className="flex items-center gap-1 opacity-90 hover:opacity-100 transition"
          >

            {showBalance ? (
            <>
                Tutup Saldo
                <EyeOff size={15} />
            </>
            ) : (
            <>
                Lihat Saldo
                <Eye size={15} />
            </>
            )}

          </button>
        </p>

      </div>

    </div>
  )
}

export default ProfileBalance