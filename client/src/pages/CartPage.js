import React,{useState,useEffect} from 'react'
import Layout from '../components/layout/layout'
import { useCart } from '../context/cart'
import { useAuth } from '../context/auth'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import DropIn from 'braintree-web-drop-in-react'
import toast from "react-hot-toast";
const CartPage = () => {
    const [cart, setCart] = useCart()
    const [auth, setAuth] = useAuth()
    const [clientToken, setClientToken] = useState("")
    const [instance, setInstance] = useState("")
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()


    //total price
    const totalPrice = () => {
    try {
        let total = cart.reduce((acc, item) => {
            return acc + item.price;
        }, 0);
        return total.toLocaleString("en-US", {style:"currency", currency:"USD"});
    } catch (error) {
        console.log(error);
    }
};



    //delete items
    const removeCartItem = (pid) => {
       try {
        let myCart =[...cart]
        let index = myCart.findIndex((item) => item._id === pid)
        myCart.splice(index, 1)
        setCart(myCart)
        localStorage.setItem("cart",JSON.stringify(myCart))
       } catch (error) {
        console.log(error)
        
       }
    };

   //get 
   const getToken = async () => {
     try {
      const {data} = await axios.get(`${process.env.REACT_APP_API}/api/v1/product/braintree/token`)
      setClientToken(data?.clientToken )
     } catch (error) {
       console.log(error)
      
     }
   } 

   useEffect(() => {
    getToken()},[auth?.token])

    const handlePayment = async () => {
      try {
        setLoading(true);
        const { nonce } = await instance.requestPaymentMethod();
        const { data } = await axios.post(`${process.env.REACT_APP_API}/api/v1/product/braintree/payment`, {
          nonce,
          cart,
        });
        setLoading(false);
        localStorage.removeItem("cart");
        setCart([]);
        navigate("/dashboard/user/orders");
        toast.success("Payment Completed Successfully ");
      } catch (error) {
        console.log(error);
        setLoading(false);
      }
    };

  return (
    <Layout>
  <div className='container' >
    <div className='row' >
        <div className='col-md-12' >
            <h1 className='text-center bg-light p-2 m-3'>
                {`hello ${auth?.token && auth?.user?.name}`}
            </h1>
            <h4  className='text-center'  >
              {cart?.length
                ? `you have ${cart.length} items in your cart ${auth?.token? "" : "place login to checkout" }`
                : 'your cart is empty'}
            </h4>
        </div>
        
    </div>
    <div className='row'>
      <div className='col-md-8 '>
        <div className='row'>
          {cart?.map((p) => (
            <div className='row mb-2 p-3 card flex-row'>
             <div className='col-md-4'>
             <img
                    src={`${process.env.REACT_APP_API}/api/v1/product/get-product-photo/${p._id}`}
                    className="card-img-top"
                    alt={p.name}
                  /></div> 
             <div className='col-md-8'>
              <h4>{p.name}</h4>
              <p>{p.description.substring(0, 40)}</p>
              <p>Prices:{p.price}$</p>
              <button className='btn btn-danger' onClick={() => removeCartItem(p._id)  } >remove</button> 
              </div>   
            </div>
           ))}  
        </div>
      </div>
      <div className='col-md-4 text-center'>
        <h2>Cart summary</h2>
        <p>Total | checkout | Payment</p>
        <hr />
        <h4>Total:{totalPrice()}</h4>
        {auth?.user?.address ? (
          <div className='mb-3 '>
            <h4>Current Address</h4>
            <h5>{auth?.user?.address}</h5>
            <button className='btn btn-dark' onClick={() => navigate("/dashboard/user/profile")}>Update address</button>
          </div>
        ):(
          <div className='mb-3 '>
           {
            auth?.token? (
              <button className='btn btn-dark' onClick={() => navigate("/dashboard/user/profile")}>Update address</button>
            ):(
              <button className='btn btn-dark'   onClick={() =>
                navigate("/login", {
                  state: "/cart",
                })
              }>login to checkout</button>
            )
           }
          </div>
        )}

<div className="mt-2">
                {!clientToken || !auth?.token || !cart?.length ? (
                  ""
                ) : (
                  <>
                    <DropIn
                      options={{
                        authorization: clientToken,
                        paypal: {
                          flow: "vault",
                        },
                      }}
                      onInstance={(instance) => setInstance(instance)}
                    />

                    <button
                      className="btn btn-primary"
                      onClick={handlePayment}
                      disabled={loading || !instance || !auth?.user?.address}
                    >
                      {loading ? "Processing ...." : "Make Payment"}
                    </button>
                  </>
                )}
              </div>
      </div>
    </div>
  </div>

    </Layout>
  )
}

export default CartPage