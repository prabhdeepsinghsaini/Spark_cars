import React, { useState, useEffect } from 'react'
import Layout from '../../components/layout/layout'
import UserMenu from '../../components/layout/UserMenu'
import { useAuth } from '../../context/auth'
import axios from 'axios'
import { toast } from 'react-hot-toast' 
const Profile = () => {
 //cntext
 const [auth, setAuth] = useAuth()  

  //stste
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [phone, setPhone] = useState("")
  const [address, setAddress] = useState("")

  //get user data
  useEffect(() => {
    if (auth && auth.user) {
      const { email, name, phone, address } = auth.user;
      setName(name);
      setEmail(email);
      setPhone(phone);
      setAddress(address);
    }
  }, [auth?.user]);

  const handlesubmit = async (e) => {
    e.preventDefault();
    
    try {
        const {data} = await  axios.put(`${process.env.REACT_APP_API}/api/v1/auth/profile`,{
            name, email, password, phone, address
        } )
        if(data?.error){
            toast.error(data.error)
        }else{
            setAuth({...auth, user:data?.updatedUser})
            let ls = localStorage.getItem("auth")
            ls = JSON.parse(ls)
            ls.user = data.updatedUser
            localStorage.setItem("auth", JSON.stringify(ls))
            toast.success("Profile Updated")
        }       
        
    } catch (error) {
        console.log(error)
        toast.error('Something went wrong')
    }
 }
  return (
    <Layout title="Profile" >
    <div className="container-fluid m-3 p-3">
    <div className='row'>
        <div className='col-md-3' >
        <UserMenu />
        </div>
        <div className='col-md-9' >
        <section className="vh-140 gradient-custom">
  <div className="container py-5 h-100">
    <div className="row justify-content-center align-items-center h-100">
      <div className="col-12 col-lg-9 col-xl-7">
        <div className="card shadow-2-strong card-registration" style={{borderRadius: 15}}>
          <div className="card-body p-4 p-md-5">
            <h3 className="mb-4 pb-2 pb-md-0 mb-md-5">USER PROFILE</h3>
            <form  onSubmit={handlesubmit}>
              <div className="row">
                <div className="col-md-6 mb-4">
                  <div data-mdb-input-init className="form-outline">
                    <input type="text" id="Name" value={name} onChange={(e) => setName(e.target.value)} className="form-control form-control-lg" />
                    <label className="form-label" htmlFor="firstName"> Name</label>
                  </div>
                </div>
                <div className="col-md-6 mb-4">
                  <div data-mdb-input-init className="form-outline">
                    <input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} className="form-control form-control-lg"  disabled />
                    <label className="form-label" htmlFor="lastName">email</label>
                  </div>
                </div>
              </div>
              <div className="row">
                <div className="col-md-6 mb-4 d-flex align-items-center">
                  <div data-mdb-input-init className="form-outline datepicker w-100">
                    <input type="password" value={password} className="form-control form-control-lg" onChange={(e) => setPassword(e.target.value)} id="password" />
                    <label htmlFor="birthdayDate" className="form-label">password</label>
                  </div>
                </div>
                {/* <div className="col-md-6 mb-4">
                  
                  <select name="gender" id="gender" value={gender} onChange={(e) => setGender(e.target.value)}>
                        <option value="">select</option>
                        <option value="male">male</option>
                        <option value="female">female</option>
                  

                    </select> <br></br>
                    <label htmlFor="birthdayDate" id='gender' className="form-label">gender</label>

                </div> */}
              </div>
              <div className="row">
                <div className="col-md-6 mb-4 pb-2">
                  <div data-mdb-input-init className="form-outline">
                    <input type="text" id="Address" value={address} onChange={(e) => setAddress(e.target.value)} className="form-control form-control-lg" />
                    <label className="form-label" htmlFor="emailAddress">address</label>
                  </div>
                </div>
                <div className="col-md-6 mb-4 pb-2">
                  <div data-mdb-input-init className="form-outline">
                    <input type="tel" id="phoneNumber" value={phone} onChange={(e) => setPhone(e.target.value)} className="form-control form-control-lg" />
                    <label className="form-label" htmlFor="phoneNumber">Phone Number</label>
                  </div>
                </div>
              </div>
              
             
              <div className="mt-4 pt-2">
               <button type="submit" className="btn btn-primary btn-lg">Update</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

        </div>
    </div>
    </div>
</Layout>
  )
}

export default Profile