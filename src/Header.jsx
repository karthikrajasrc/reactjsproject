const Header = ({ getDataFromChild }) => {

    let message = "Hi, this message is from child!!"
    getDataFromChild(message);

  return (
    <div>
      
    </div>
  )
}

export default Header;
