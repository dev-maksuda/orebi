import { createSlice } from '@reduxjs/toolkit'
// import { PayloadAction } from '@reduxjs/toolkit'
// import { RootState } from '../../app/store'


// Define the initial state using that type
const initialState = {
  name: 'mina',
  class: '11',
  address: 'uttara',
  id: 'sgrdabsababbba'
}

localStorage.setItem("userData", JSON.stringify(initialState))

export const userSlice = createSlice({
  name: 'userData',
  initialState,
  reducers: {
    userData: (state, action) => {
      state.value 
    }
  }
})

export const { userData } = userSlice.actions

export default userSlice.reducer