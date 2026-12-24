export default function DishCard({name,price,stock}){

  return(
    <div style={{border: "1px solid black",width: "400px",margin:"auto",padding: "10px"}}>
      <h2>{name}</h2>
      <h2>{price}</h2>
      <button style={{backgroundColor: stock == "Sold Out"? "red" : "blue",borderRadius: "5px",color: "white",width: "70px",height: "30px"}}>{stock}</button>
    </div>
  )
}