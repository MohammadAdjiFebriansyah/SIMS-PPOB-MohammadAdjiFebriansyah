import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  token: localStorage.getItem('token') || null,
  isLogin: !!localStorage.getItem('token'),
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginSuccess: (state, action) => {
      state.token = action.payload
      state.isLogin = true

      localStorage.setItem('token', action.payload)
    },

    logout: (state) => {
      state.token = null
      state.isLogin = false

      localStorage.removeItem('token')
    },
  },
})

export const { loginSuccess, logout } = authSlice.actions

export default authSlice.reducer