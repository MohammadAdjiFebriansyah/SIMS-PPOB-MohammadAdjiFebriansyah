import { useEffect } from 'react'
import { Navigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'

import api from '../api/axios'
import { setBalance } from '../features/balance/balanceSlice'
import { setProfile } from '../features/profile/profileSlice'

function ProtectedRoute({ children }) {
  const dispatch = useDispatch()
  const isLogin = useSelector((state) => state.auth.isLogin)

  useEffect(() => {
    if (!isLogin) return

    const fetchInitialData = async () => {
      try {
        const [profileRes, balanceRes] = await Promise.all([
          api.get('/profile'),
          api.get('/balance'),
        ])

        dispatch(setProfile(profileRes.data.data))
        dispatch(setBalance(balanceRes.data.data.balance))
      } catch (error) {
        console.error('Gagal mengambil data awal:', error)
      }
    }

    fetchInitialData()
  }, [isLogin])

  if (!isLogin) {
    return <Navigate to="/login" replace />
  }

  return children
}

export default ProtectedRoute