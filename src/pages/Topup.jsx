import { useState } from 'react'
import toast from 'react-hot-toast'
import { useSelector, useDispatch } from 'react-redux'

import Navbar from '../components/Navbar'
import ProfileBalance from '../components/ProfileBalance'
import api from '../api/axios'
import { Banknote } from 'lucide-react'
import formatCurrency from '../utils/formatCurrency'
import Swal from 'sweetalert2'
import { useNavigate } from 'react-router-dom'
import Logo from '../assets/Logo.png'
import { NumericFormat } from 'react-number-format'
import { setBalance } from '../features/balance/balanceSlice'

const NOMINAL_LIST = [10000, 20000, 50000, 100000, 250000, 500000]
const MIN_TOPUP = 10000
const MAX_TOPUP = 1000000

function Topup() {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const profile = useSelector((state) => state.profile.profile)
  const balance = useSelector((state) => state.balance.balance)

  const [showBalance, setShowBalance] = useState(false)
  const [amount, setAmount] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const numericAmount = Number(amount || 0)

  const validateAmount = () => {
    if (!numericAmount || numericAmount < MIN_TOPUP) {
      toast.error(`Minimal top up adalah ${formatCurrency(MIN_TOPUP)}`)
      return false
    }
    if (numericAmount > MAX_TOPUP) {
      toast.error(`Maksimal top up adalah ${formatCurrency(MAX_TOPUP)}`)
      return false
    }
    return true
  }

  const handleTopup = async () => {
    if (!validateAmount()) return

    const result = await Swal.fire({
      imageUrl: Logo,
      imageWidth: 80,
      imageHeight: 80,
      html: `
        <div style="display:flex;flex-direction:column;align-items:center">
          <p style="font-size:18px;color:#6b7280;">
            Anda yakin untuk Top Up sebesar
          </p>
          <h1 style="font-size:32px;font-weight:700;margin-top:10px;margin-bottom:20px;">
            ${formatCurrency(numericAmount)}
          </h1>
        </div>
      `,
      showCancelButton: true,
      confirmButtonText: 'Ya, lanjutkan Top Up',
      cancelButtonText: 'Batalkan',
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#9ca3af',
    })

    if (!result.isConfirmed) return

    setIsLoading(true)

    try {
      const res = await api.post('/topup', {
        top_up_amount: numericAmount,
      })

      const newBalance = res.data.data.balance
      dispatch(setBalance(newBalance))

      await Swal.fire({
        icon: 'success',
        title: 'Top Up Berhasil',
        html: `
          <p>Top Up sebesar</p>
          <h1 style="font-size:32px;font-weight:700;margin-top:10px;">
            ${formatCurrency(numericAmount)}
          </h1>
        `,
        confirmButtonText: 'Kembali ke Beranda',
        confirmButtonColor: '#ef4444',
      })

      setAmount('')
      navigate('/')
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || 'Terjadi kesalahan, silakan coba lagi'

      await Swal.fire({
        icon: 'error',
        title: 'Top Up Gagal',
        html: `
          <p>Top Up sebesar</p>
          <h1 style="font-size:32px;font-weight:700;margin-top:10px;margin-bottom:10px;">
            ${formatCurrency(numericAmount)}
          </h1>
          <p style="color:#ef4444;font-size:14px;">${errorMessage}</p>
        `,
        confirmButtonText: 'Coba Lagi',
        confirmButtonColor: '#ef4444',
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleSelectNominal = (nominal) => {
    setAmount(String(nominal))
  }

  const isButtonDisabled = !numericAmount || isLoading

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

        <div className="p-6">
          <h1 className="text-xl text-gray-500 mb-2">Silahkan masukkan</h1>
          <h1 className="text-3xl font-bold mb-6">Nominal Top Up</h1>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Input & Tombol */}
            <div>
              <div className="relative mb-4">
                <Banknote
                  size={20}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <NumericFormat
                  placeholder="Masukkan nominal Top Up"
                  value={amount}
                  thousandSeparator="."
                  decimalSeparator=","
                  prefix="Rp "
                  allowNegative={false}
                  onValueChange={(values) => setAmount(values.value)}
                  className="
                    border border-gray-300 rounded-xl
                    p-4 pl-12 w-full
                    focus:outline-none focus:ring-2
                    focus:ring-red-200 focus:border-red-500
                    transition
                  "
                />
              </div>

              <button
                onClick={handleTopup}
                disabled={isButtonDisabled}
                className="
                  bg-red-500 hover:bg-red-600
                  disabled:bg-gray-300 disabled:cursor-not-allowed
                  text-white w-full mt-6 p-4 rounded-xl
                  transition font-semibold
                "
              >
                {isLoading ? 'Memproses...' : 'Top Up'}
              </button>
            </div>

            {/* Nominal Cepat */}
            <div className="grid grid-cols-3 gap-4">
              {NOMINAL_LIST.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => handleSelectNominal(item)}
                  className={`
                    border rounded-xl p-4 transition font-semibold text-sm
                    ${
                      numericAmount === item
                        ? 'border-red-500 bg-red-50 text-red-500'
                        : 'bg-white border-gray-300 hover:border-red-500 hover:text-red-500'
                    }
                  `}
                >
                  {formatCurrency(item)}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Topup