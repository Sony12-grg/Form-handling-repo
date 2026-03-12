import { createSlice } from '@reduxjs/toolkit'


export const userSlice = createSlice({
  name: 'userSlice',
  initialState: {
    users: []
  },

  reducers: {
    setUser: (state, action) => {
        state.users.push(action.payload);
    }
  }
});

// Action creators are generated for each case reducer function
export const { setUser } = userSlice.actions
