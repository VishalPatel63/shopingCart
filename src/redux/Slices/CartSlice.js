import { createSlice } from "@reduxjs/toolkit";

export const CartSlice = createSlice({
    name:"cart",
    initialState:[],
    reducers:{
        add:(state,action) =>{
            state.push(action.payload);
            // payload jo input parmeter send kiya hhonge vahi batata hai
            // action.payload se access kr sakte ho
        },
        remove:(state,action) =>{
            return state.filter((item) => item.id  !== action.payload);
            // only vahi vali item ko retain krna jo action me input id aai ho usake equal na ho
        },
    }
});


export  const {add,remove} = CartSlice.actions;
export default CartSlice.reducer;


//  state ko acces karne ke liye useSelector() ka  use karte hai