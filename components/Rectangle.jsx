import "../styles/rectangle.css"

const Rectangle = ({ statment, max, min, icon }) => {
  return (
    <div className="rectangle">
      <p>{statment}</p>
      <img src={icon} alt="" />
      <div className="rectangle-temps">
        <p>{max}</p>
        <p>{min}</p>
      </div>
      
    </div>
  )
}

export default Rectangle