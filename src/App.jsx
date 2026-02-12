import axios from "axios"
import { useEffect, useState } from "react"


const App = () => {


const [todos, setTodos] = useState([]);

  useEffect(() => {
    axios.get("https://698e04a6aded595c2530d737.mockapi.io/todoapp")
      .then(response => setTodos(response.data));
  }, []);


  return (
    <>
      <h1>Todos:</h1>
      <ul>
        {
          todos.map(todo => <li key={todo.id}>{todo.name}</li>)
        }
      </ul>
    </>
  )
}

export default App
