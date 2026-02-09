import Header from './Header'

const App = () => {

  const getDataFromChild = (message) => {
    console.log(message);
  }

  return (
    <>
      <Header  getDataFromChild = {getDataFromChild}  />
    </>
  )
}

export default App
