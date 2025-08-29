import {createSlice} from "@reduxjs/toolkit"
let initialStage = JSON.parse(localStorage.getItem("cart"))
const cartSlice = createSlice(
    {
        name:"cart",
        initialState:initialStage,
        reducers:{
            addToCart(state,action){
                state.push(action.payload)
                localStorage.setItem("cart",JSON.stringify(state))
            },
            removeFromCart(state,action){
                let itemId = action.payload
                let newCart = state.filter(state=>state.id !== itemId)
                localStorage.setItem('cart',JSON.stringify(newCart))
                return newCart
            }
        }
    }
)
export default cartSlice.reducer
export const {addToCart,removeFromCart} = cartSlice.actions

