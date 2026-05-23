import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  list: [],
  offset: 0,
}

const transactionSlice = createSlice({
  name: 'transaction',
  initialState,
  reducers: {
    setTransactions: (state, action) => {
      state.list = action.payload
    },
    appendTransactions: (state, action) => {
      state.list = [...state.list, ...action.payload]
    },
    resetTransactions: (state) => {
      state.list = []
      state.offset = 0
    },
    setOffset: (state, action) => {
      state.offset = action.payload
    },
  },
})

export const {
  setTransactions,
  appendTransactions,
  resetTransactions,
  setOffset,
} = transactionSlice.actions

export default transactionSlice.reducer