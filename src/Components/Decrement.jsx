import React from 'react';
import { useDispatch } from 'react-redux';
import { decrement } from '../redux/CounterSlice';

function Decrement() {

  const dispatch = useDispatch();

  return (
    <button
      onClick={() => dispatch(decrement())}
      className="bg-red-500 text-white px-6 py-3 rounded-lg hover:bg-red-600"
    >
      Decrement -
    </button>
  );
}

export default Decrement;