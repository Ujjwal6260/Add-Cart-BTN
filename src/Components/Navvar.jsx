import {useState, useEffect, useContext} from 'react'
import {Link} from 'react-router-dom'
import { CartContext } from '../App'
// import { CartContext } from "../App"

function Navvar()
{
    const {cart} = useContext(CartContext)
    return(
        <>
            <div className = 'h-15 bg-black text-white'>
                <div className = 'flex justify-end text-white gap-5 items-center pr-4 pt-4'>
                    <Link to = '/'></Link>
                    <Link to = '/Product'>Product</Link>

                    <div className="relative inline-block">
                      <Link to= "/Cart"
                         className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition">
                                Cart
                      </Link>

                            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-semibold rounded-full h-5 w-5 flex items-center justify-center">{cart.length}</span>
                    </div>
                </div>
            </div>


        </>
    )
}

export default Navvar