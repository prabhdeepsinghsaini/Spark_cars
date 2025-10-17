import React from 'react'
import { Link } from 'react-router-dom'
import Layout from '../components/layout/layout'

const Pagenotfound = () => {
  return (
    <Layout>
      <div className="pnf">
        <h1>404</h1>
        <h2>Page Not Found</h2>
        <Link to="/" ><button className="pnf-btn">Go Back</button></Link>
      </div>
    </Layout>
  )
}

export default Pagenotfound