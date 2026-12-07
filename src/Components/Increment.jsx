import React from 'react';
import { useDispatch } from 'react-redux';
import { increment } from '../redux/CounterSlice';

function Increment() {

  const dispatch = useDispatch();

  return (
    <button
      onClick={() => dispatch(increment())}
      className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600"
    >
      Increment +
    </button>
  );
}

export default Increment;