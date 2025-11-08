import { createSlice, current } from "@reduxjs/toolkit";

const initialState= {
    currentUser: null, 
    loading: false, 
    error: false, 
};

const userSlice = createSlice({
    name:'user', 
    initialState, 
    reducers: {
        signinStart: (state) => {
            state.loading = true;
        },
        signInSuccess: (state, action) => {
            state.currentUser = action.payload;
            state.loading  = false;
            state.error = false;
        }, 
        signInFailure: (state, action) => {
            state.loading  = false;
            state.error = action.payload;  // store the message object
        }, 
        updateUserStart: (state) => {
      state.loading = true;
    },
         updateUserFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
        

        deleteUserStart: (state) => {
      state.loading = true;
    },
    deleteUserSuccess: (state) => {
      state.currentUser = null;
      state.loading = false;
      state.error = false;
    },
    deleteUserFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

     signOut: (state) => {
      state.currentUser = null
      state.loading = false;
      state.error = false;
    },


        
    }
})

export const { signInSuccess, signInFailure, signinStart,deleteUserStart,deleteUserSuccess,deleteUserFailure, signOut  , updateUserStart , updateUserFailure} = userSlice.actions;

export default userSlice.reducer;