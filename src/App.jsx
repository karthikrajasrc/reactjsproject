const App = () => {

  const colors = ['red', 'green', 'blue', 'orange', 'purple'];

  return (
    <div>
      <h1>Color Variants:</h1>
      <ul>
        {
          colors.map((clr, index) => (<li key={index}>{clr} </li>))
        }
      </ul>
    </div>
  )
}

export default App
