import React, {useState} from 'react'
import Layout from '../../components/layout/layout'
import axios from 'axios'
import { useNavigate  } from 'react-router-dom'
import toast from 'react-hot-toast';

const ForgetPassword = () => {

    const navigate = useNavigate()
  
    
      const [email, setEmail] = useState("")
      const [newPassword, setNewPassword] = useState("")
      const [answer, setAnswer] = useState("")
      
      
      const handlesubmit = async (e) => {
          e.preventDefault();
          const data = {email,newPassword,answer}
          try {
              const res = await  axios.post(`${process.env.REACT_APP_API}/api/v1/auth/forget-password`, data)
              if ( res.data.success) {
                 toast.success(res.data.message)
                 
                
  
                 navigate('/login') 
                 
              }else{
                  toast.error(res.data.message)
              }
          } catch (error) {
              console.log(error)
              toast.error('Something went wrong')
          }
       }
  return (
    <Layout title={"ForgetPassword"}>
        <section className="vh-100 gradient-custom">
<div className="container py-5 h-100">
  <div className="row justify-content-center align-items-center h-100">
    <div className="col-12 col-lg-9 col-xl-7">
      <div className="card shadow-2-strong card-registration" style={{borderRadius: 15}}>
        <div className="card-body p-4 p-md-5">
          <h3 className="mb-4 pb-2 pb-md-0 mb-md-5">reset password Form</h3>
          <form  onSubmit={handlesubmit}>
            <div className="row">
              <div className="col-md-6 mb-4">
                <div data-mdb-input-init className="form-outline">
                  <input type="email" id="Name" value={email} onChange={(e) => setEmail(e.target.value)} className="form-control form-control-lg" required />
                  <label className="form-label" htmlFor="firstName"> email</label>
                </div>
                <div data-mdb-input-init className="form-outline">
                  <input type="text" id="Name" value={answer} onChange={(e) => setAnswer(e.target.value)} className="form-control form-control-lg" required />
                  <label className="form-label" htmlFor="firstName"> enter your answer</label>
                </div>

              </div>
              <div className="col-md-6 mb-4">
                <div data-mdb-input-init className="form-outline">
                  <input type="password" id="email" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} className="form-control form-control-lg" required />
                  <label className="form-label" htmlFor="lastName">password</label>
                </div>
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

export default ForgetPassword