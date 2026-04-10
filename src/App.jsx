import { Routes, Route } from "react-router-dom"
import Navvar from './Components/Navvar'
import Product from './Components/Product'
import Cart from './Components/Cart'
import { createContext, useState  } from "react"
import Skelton from "./Components/Skelton"


export const CartContext = createContext()

function App()
{
  const [cart, setCart] = useState([])
  return(
    <CartContext.Provider value = {{cart, setCart}}>
      <>
      <div>
          <Navvar/>
            <Routes>
                {/* <Route path="/" element = {<Product/>}></Route> */}
                <Route path="/Product" element = {<Product/>}></Route>
                <Route path="/Cart" element = {<Cart/>}></Route>
                <Route element = {<Skelton/>}></Route>
            </Routes>
      </div>
      </>
    </CartContext.Provider>
  )
}
export default App