import {useState, useEffect, useContext} from "react"
import { CartContext } from "../App"

function Product()
{
    const {cart,setCart} = useContext(CartContext)
    const[item, setItem] = useState({products : []})
    // console.log(item)
    useEffect(() => {
       async function getData()
       {
        const res = await fetch('https://dummyjson.com/products')
        const data = await res.json()
        setItem(data)
       }
       getData()
    },[])
    return(
        <>
            <div className = 'grid grid-cols-4 gap-4 m-2'>
               { item.products.map((item , index) => {
                return(
                    <div key = {item.id} className = 'h-87.5 w-75 border border-black'>
                        <img 
                        className='h-62.5 w-50 flex justify-center items-center'
                        src={item.thumbnail} 
                        alt="images" />

                        <div className="flex justify-between">
                            <span className = 'p-4 font-bold'>${item.price}</span>
                            <p className = 'p-4 font-semibold text-blue-800'>{item.category}</p>
                        </div>

                        <div className = 'flex gap-5 pl-10'>
                            <button
                            onClick={(() => {
                                const foundProduct = cart.find((cp) => {
                                    return cp.id === item.id
                                })

                                if(!foundProduct)
                                {
                                    setCart((prev) => [...prev ,{...item, quantity : 1}])
                                }
                                else
                                {
                                    // setCart((prev) => [...prev ,{...item, quantity : foundProduct.quantity + 1}])

                                    let filterdArr = cart.filter((cp) => {
                                        return cp.id !== foundProduct.id
                                    })
                                    filterdArr.push({...foundProduct, quantity : foundProduct.quantity + 1})
                                    setCart(filterdArr)
                                }
                            })}
                              className="border  font-semibold p-1 bg-blue-800 text-black"> 
                                Add To Cart
                            </button>

                            <button 
                              onClick={(() => {
                                const foundProduct = cart.find((cp) =>{
                                return cp.id === item.id
                                })
                                if(foundProduct) 
                                {
                                    if(foundProduct.quantity > 1)
                                    {
                                        let filterdArr = cart.filter((cp) => {
                                            return cp.id !== foundProduct.id
                                        })
                                        filterdArr.push({...foundProduct, quantity : foundProduct.quantity-1})
                                        setCart(filterdArr)
                                    }

                                    else{
                                        let filterdArr = cart.filter((cp) => {
                                            return cp.id !== foundProduct.id
                                        })
                                        setCart(filterdArr)
                                    }
                                }


                              })}
                              className="border  font-semibold p-1 bg-red-800 text-white">
                                Remove Cart
                            </button>

                        </div>

                    </div>
                )

                })}
            </div>
        </>
    )
}
export default Product