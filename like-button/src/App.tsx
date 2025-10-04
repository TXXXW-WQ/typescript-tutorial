
import './App.css'
import LikeButton from './LikeButton'

interface Todo{
  id: number;
  text: string;
  isCompleted: boolean;
}
function App() {
  const ToDoList : Todo ;
  return (
    <div>
      <LikeButton />
    </div>
  )
  
}

export default App
