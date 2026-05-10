import './App.css'
import Greeting from './Greeting.tsx';
import Counter from './Counter.tsx';
import TaskList from './TaskList.tsx';

function App() {
  return (
    <>
      <Greeting name="Alice" age={30} />
      <Greeting name="Bob" />
      <Counter />
      <TaskList />
    </>
  );
}

export default App
