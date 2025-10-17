import React from 'react'
import Layout from '../components/layout/layout'

const About = () => {
  return (
    <Layout title={"About us "}>
      <div className="row contactus ">
        <div className="col-md-6 ">
          <img
            src="About-Us-PNG-Pic.png"
            alt="contactus"
            style={{ width: "100%" }}
          />
        </div>
        <div className="col-md-4">
          <p className="text-justify mt-2">
            
            about Company infomation
          </p>
        </div>
      </div>
    </Layout>
  )
}

export default About