import "../styles/square.css"

const Square = ({ statment, number }) => {
  return (
    <>
      <div className='square'>
        <p>{statment}</p>
        <p>{number}</p>
      </div>
    </>
  );
}

export default Square