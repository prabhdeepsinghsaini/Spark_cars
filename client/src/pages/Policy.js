import React from 'react'
import Layout from '../components/layout/layout'

const Policy = () => {
  return (
    <Layout title={"Privacy Policy"}>
    <div className="row contactus ">
      <div className="col-md-6 ">
        <img
          src="policy.png"
          alt="contactus"
          style={{ width: "100%" }}
        />
      </div>
      <div className="col-md-4">
        <p>poilcy of Company</p>
      </div>
    </div>
  </Layout>
  )
}

export default Policy