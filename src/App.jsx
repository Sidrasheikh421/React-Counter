
import { useSelector } from 'react-redux';
import Increment from './Components/Increment';
import Decrement from './Components/Decrement';
import Reset from './Components/Reset';

const App = () => {

  const count = useSelector((state) => state.counter.value);

  return (
    <div className="min-h-screen flex items-center justify-center bg-purple-300">

      <div className="bg-white p-10 rounded-2xl shadow-xl text-center">

        <h1 className="text-3xl font-bold  underline text-black-700 mb-6">
           Counter
        </h1>

        <h2 className="text-6xl font-bold mb-8">
          {count}
        </h2>

        <div className="flex gap-3 justify-center mb-5">
          <Increment />
          <Decrement />
        </div>

        <Reset />

      </div>

    </div>
  );
}

export default App;
 
