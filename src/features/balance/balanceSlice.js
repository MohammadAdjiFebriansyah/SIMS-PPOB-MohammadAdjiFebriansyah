import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  balance: 0,
}

const balanceSlice = createSlice({
  name: 'balance',
  initialState,
  reducers: {
    setBalance: (state, action) => {
      state.balance = action.payload
    },
    clearBalance: (state) => {
      state.balance = 0
    },
  },
})

export const { setBalance, clearBalance } = balanceSlice.actions
export default balanceSlice.reducer