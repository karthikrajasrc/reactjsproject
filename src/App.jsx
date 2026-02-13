import axios from "axios";
import { use, useEffect, useState } from "react";

const App = () => {

  const [todos, settodos] = useState([]);

  useEffect(() => {
    axios.get("https://698e04a6aded595c2530d737.mockapi.io/todoapp")
      .then(response => settodos(response.data));
  });
  return (
    <>
      <h1>Fectch Todos</h1>
      <button>Fetch API</button>
      <ul>
        {
          todos.map(todo => (<li key={todo.id}>{todo.description}</li>))
        }
      </ul>
    </>
  )
}

export default App
