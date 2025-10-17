import React , {useState} from 'react'
import Layout from '../../components/layout/layout'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast';
 

const Register = () => {
  

    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [phone, setPhone] = useState("")
    const [address, setAddress] = useState("")
    const [answer, setAnswer] = useState("")
    

    const navigate = useNavigate()

//    form function
 const handlesubmit = async (e) => {
    e.preventDefault();
    const data = {name,email,password,phone,address,answer}
    try {
        const res = await  axios.post(`${process.env.REACT_APP_API}/api/v1/auth/register`, data)
        if ( res.data.success) {
          
           navigate('/login') 
           toast.success(res.data.message)
        }else{
            toast.error(res.data.message)
        }
    } catch (error) {
        console.log(error)
        toast.error('Something went wrong')
    }
 }

  return (
    <Layout title="Register ">
      <section className="vh-140 gradient-custom">
  <div className="container py-5 h-100">
    <div className="row justify-content-center align-items-center h-100">
      <div className="col-12 col-lg-9 col-xl-7">
        <div className="card shadow-2-strong card-registration" style={{borderRadius: 15}}>
          <div className="card-body p-4 p-md-5">
            <h3 className="mb-4 pb-2 pb-md-0 mb-md-5">Registration Form</h3>
            <form  onSubmit={handlesubmit}>
              <div className="row">
                <div className="col-md-6 mb-4">
                  <div data-mdb-input-init className="form-outline">
                    <input type="text" id="Name" value={name} onChange={(e) => setName(e.target.value)} className="form-control form-control-lg" required />
                    <label className="form-label" htmlFor="firstName"> Name</label>
                  </div>
                </div>
                <div className="col-md-6 mb-4">
                  <div data-mdb-input-init className="form-outline">
                    <input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} className="form-control form-control-lg" required />
                    <label className="form-label" htmlFor="lastName">email</label>
                  </div>
                </div>
              </div>
              <div className="row">
                <div className="col-md-6 mb-4 d-flex align-items-center">
                  <div data-mdb-input-init className="form-outline datepicker w-100">
                    <input type="password" value={password} className="form-control form-control-lg" onChange={(e) => setPassword(e.target.value)} id="password" required />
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
                    <input type="text" id="Address" value={address} onChange={(e) => setAddress(e.target.value)} className="form-control form-control-lg" required />
                    <label className="form-label" htmlFor="emailAddress">address</label>
                  </div>
                </div>
                <div className="col-md-6 mb-4 pb-2">
                  <div data-mdb-input-init className="form-outline">
                    <input type="tel" id="phoneNumber" value={phone} onChange={(e) => setPhone(e.target.value)} className="form-control form-control-lg" required />
                    <label className="form-label" htmlFor="phoneNumber">Phone Number</label>
                  </div>
                </div>
              </div>
              <div className="col-md-6 mb-4 pb-2">
                  <div data-mdb-input-init className="form-outline">
                    <input type="tel" id="phoneNumber" value={answer} onChange={(e) => setAnswer(e.target.value)} className="form-control form-control-lg" placeholder='your best friend name?' required />
                    <label className="form-label" htmlFor="phoneNumber">question</label>
                  </div>
                </div>
             
              <div className="mt-4 pt-2">
                <input data-mdb-ripple-init className="btn btn-primary btn-lg" type="submit" defaultValue="Submit" />
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

    </Layout>
  )
}

export default Register