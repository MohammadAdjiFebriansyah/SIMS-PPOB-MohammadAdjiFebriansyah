import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  lastTransaction: null,
  transactionStatus: null,
}

const paymentSlice = createSlice({
  name: 'payment',
  initialState,
  reducers: {
    setLastTransaction: (state, action) => {
      state.lastTransaction = action.payload
    },
    setTransactionStatus: (state, action) => {
      state.transactionStatus = action.payload
    },
    clearPayment: (state) => {
      state.lastTransaction = null
      state.transactionStatus = null
    },
  },
})

export const { setLastTransaction, setTransactionStatus, clearPayment } =
  paymentSlice.actions

export default paymentSlice.reducer