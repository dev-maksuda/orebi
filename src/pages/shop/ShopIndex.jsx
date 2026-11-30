import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { decrement, increment } from '../../slices/counterSlice'


const ShopIndex = () => {

   const count = useSelector (state => state.counter.value)
   const dispatch = useDispatch()

   const userData = JSON.parse(localStorage.getItem("userData"))

  return (
    <div>
      <button onClick={() => dispatch(decrement())}>Decrement</button>
      <h1 className="text-2xl text-red-500 py-10">Count {count} </h1>
      <button onClick={() => dispatch(increment())}>Increment</button>
    </div>
  );
};

export default ShopIndex;