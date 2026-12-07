import React from 'react';
import { useDispatch } from 'react-redux';
import { reset } from '../redux/CounterSlice'

function Reset() {

  const dispatch = useDispatch();

  return (
    <button
      onClick={() => dispatch(reset())}
      className="bg-purple-600 text-white px-8 py-3 rounded-lg hover:bg-purple-700"
    >
      Reset
    </button>
  );
}

export default Reset;