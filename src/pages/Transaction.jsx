import { useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'

import Navbar from '../components/Navbar'
import ProfileBalance from '../components/ProfileBalance'
import api from '../api/axios'
import formatCurrency from '../utils/formatCurrency'

import {
  setTransactions,
  appendTransactions,
  setOffset,
} from '../features/transaction/transactionSlice'

const LIMIT = 5

function Transaction() {
  const dispatch = useDispatch()

  const profile = useSelector((state) => state.profile.profile)
  const balance = useSelector((state) => state.balance.balance)
  const transactions = useSelector((state) => state.transaction?.list ?? [])
  const offset = useSelector((state) => state.transaction?.offset ?? 0)

  const [showBalance, setShowBalance] = useState(false)
  const [hasMore, setHasMore] = useState(true)

  useEffect(() => {
    getTransactionHistory()
  }, [offset])

  const getTransactionHistory = async () => {
    try {
      const res = await api.get(
        `/transaction/history?offset=${offset}&limit=${LIMIT}`
      )

      const records = res?.data?.data?.records ?? []

      if (offset === 0) {
        dispatch(setTransactions(records))
      } else {
        dispatch(appendTransactions(records))
      }

      if (records.length < LIMIT) {
        setHasMore(false)
      }
    } catch (err) {
      console.error('Transaction API error:', err)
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

        <div className="p-6">

          <h1 className="text-xl font-bold mb-6">Semua Transaksi</h1>

          {transactions.length === 0 ? (

            <div className="text-center py-20">
              <p className="text-gray-400 text-lg">Belum ada transaksi</p>
            </div>

          ) : (

            <div className="space-y-4">
              {transactions.map((item) => {
                const isTopup = item.transaction_type === 'TOPUP'

                return (
                  <div
                    key={item.id || item.invoice_number}
                    className="
                      border rounded-2xl p-5
                      flex items-center justify-between
                      hover:shadow-md transition
                    "
                  >
                    <div>
                      <h1
                        className={`
                          text-2xl font-bold
                          ${isTopup ? 'text-green-600' : 'text-red-500'}
                        `}
                      >
                        {isTopup ? '+ ' : '- '}
                        {formatCurrency(item.total_amount)}
                      </h1>
                      <p className="text-gray-400 mt-1 text-sm">
                        {new Date(item.created_on).toLocaleString('id-ID', {
                          day: '2-digit',
                          month: 'long',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="font-semibold capitalize text-gray-700">
                        {item.description}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>

          )}

          {hasMore && transactions.length >= LIMIT && (
            <button
              onClick={() => dispatch(setOffset(offset + LIMIT))}
              className="
                w-full mt-8
                border border-red-500 text-red-500
                hover:bg-red-50 transition
                rounded-xl p-4 font-semibold
              "
            >
              Show More
            </button>
          )}

        </div>

      </div>

    </div>
  )
}

export default Transaction