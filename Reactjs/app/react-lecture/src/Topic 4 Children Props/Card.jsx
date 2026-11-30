const Card = (props) => {
    console.log(props);
  return (
    <div>
        <h1>{props.children}</h1>
    </div>
  )
}

export default Card;