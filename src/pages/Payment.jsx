import { useLocation, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import Swal from 'sweetalert2'
import { CreditCard } from 'lucide-react'

import Navbar from '../components/Navbar'
import ProfileBalance from '../components/ProfileBalance'
import api from '../api/axios'
import formatCurrency from '../utils/formatCurrency'
import Logo from '../assets/Logo.png'
import { setBalance } from '../features/balance/balanceSlice'

function Payment() {
  const location = useLocation()
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const profile = useSelector((state) => state.profile.profile)
  const balance = useSelector((state) => state.balance.balance)

  const service = location.state

  const [showBalance, setShowBalance] = useState(false)
  const [loading, setLoading] = useState(false)

  if (!service) {
    navigate('/')
    return null
  }

  const handlePay = async () => {
    const result = await Swal.fire({
      imageUrl: Logo,
      imageWidth: 80,
      imageHeight: 80,
      html: `
        <div style="display:flex;flex-direction:column;align-items:center">
          <p style="font-size:18px;color:#6b7280;">
            Beli ${service.service_name} senilai
          </p>
          <h1 style="font-size:32px;font-weight:700;margin-top:10px;margin-bottom:20px;">
            ${formatCurrency(service.service_tariff)} ?
          </h1>
        </div>
      `,
      showCancelButton: true,
      confirmButtonText: 'Ya, lanjutkan Bayar',
      cancelButtonText: 'Batalkan',
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#9ca3af',
    })

    if (!result.isConfirmed) return

    setLoading(true)

    try {
      await api.post('/transaction', {
        service_code: service.service_code,
      })

      // Fetch balance terbaru dari API setelah transaksi berhasil
      const balanceRes = await api.get('/balance')
      dispatch(setBalance(balanceRes.data.data.balance))

      await Swal.fire({
        icon: 'success',
        title: 'Pembayaran Berhasil',
        html: `
          <p>${service.service_name}</p>
          <h2 style="font-size:26px;font-weight:700;color:#16a34a;margin-top:10px;">
            ${formatCurrency(service.service_tariff)}
          </h2>
        `,
        confirmButtonText: 'Kembali ke Beranda',
        confirmButtonColor: '#ef4444',
      })

      navigate('/')
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || 'Terjadi kesalahan, silakan coba lagi'

      await Swal.fire({
        icon: 'error',
        title: 'Pembayaran Gagal',
        html: `
          <p>${service.service_name}</p>
          <h2 style="font-size:26px;font-weight:700;color:#dc2626;margin-top:10px;">
            ${formatCurrency(service.service_tariff)}
          </h2>
          <p style="color:#ef4444;font-size:14px;margin-top:8px;">${errorMessage}</p>
        `,
        confirmButtonText: 'Coba Lagi',
        confirmButtonColor: '#ef4444',
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <div className="max-w-6xl mx-auto p-6">
        <ProfileBalance
          profile={profile}
          balance={balance}
          showBalance={showBalance}
          setShowBalance={setShowBalance}
        />

        <div className="mt-10 p-6">
          <h2 className="text-xl mt-2">Pembayaran</h2>

          <div className="flex items-center gap-3 mt-4 mb-4">
            <img
              src={service.service_icon}
              alt={service.service_name}
              className="w-12 h-12 rounded-sm"
            />
            <h1 className="text-xl font-bold">{service.service_name}</h1>
          </div>

          <div className="relative mb-4">
            <CreditCard
              size={20}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              value={formatCurrency(service.service_tariff)}
              disabled
              className="
                border border-gray-300 rounded-xl
                p-4 pl-12 w-full
                bg-gray-50 text-gray-500
                focus:outline-none
              "
            />
          </div>

          <button
            onClick={handlePay}
            disabled={loading}
            className="
              mt-8 w-full
              bg-red-500 hover:bg-red-600
              disabled:bg-gray-300 disabled:cursor-not-allowed
              text-white py-3 rounded-xl
              transition font-semibold
            "
          >
            {loading ? 'Memproses...' : 'Bayar'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default Payment