import { useContext } from "react"
import { CartContext } from "../App"

function Cart() {
  const { cart, setCart } = useContext(CartContext)
  let total = 0

  for (let item of cart) {
    total += item.quantity * item.price
  }

  return (
    <>
      <div className="min-h-screen bg-gray-100 p-6">
        {cart.length == 0 ? (
          <div className="flex justify-center items-center h-[70vh]">
            <h1 className="text-4xl font-bold text-gray-500">
              Cart Empty !!
            </h1>
          </div>
        ) : (
          <>
            <main className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {cart.map((item, index) => {
                return (
                  <div
                    key={index}
                    className="bg-white rounded-2xl shadow-lg p-5 border border-gray-200 hover:shadow-xl transition"
                  >
                    <div className="flex justify-center">
                      <img
                        src={item.images}
                        alt=""
                        className="h-48 w-48 object-cover rounded-xl"
                      />
                    </div>

                    <div className="mt-4 space-y-2">
                      <h2 className="text-xl font-bold text-gray-800">
                        {item.title}
                      </h2>

                      <p className="text-gray-600">
                        Quantity:
                        <span className="font-semibold text-black ml-2">
                          {item.quantity}
                        </span>
                      </p>

                      <p className="text-gray-600">
                        Price per unit:
                        <span className="font-semibold text-green-700 ml-2">
                          ${item.price}
                        </span>
                      </p>

                      <p className="text-gray-600">
                        Total price:
                        <span className="font-semibold text-blue-700 ml-2">
                          ${item.quantity * item.price}
                        </span>
                      </p>
                    </div>
                  </div>
                )
              })}
            </main>

            <div className="mt-8 flex justify-end">
              <div className="bg-black text-white px-6 py-4 rounded-2xl shadow-lg">
                <h1 className="text-2xl font-bold">
                  Total: ${Math.ceil(total)}
                </h1>
              </div>
            </div>
          </>
        )}
      </div>
    </>
  )
}

export default Cart