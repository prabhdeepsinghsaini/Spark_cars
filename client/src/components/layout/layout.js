import React from 'react'
import Header from './header'
import Footer from './footer'
import  { Toaster } from 'react-hot-toast';
import {Helmet} from "react-helmet";

const layout = ({children ,title,description,keywords,author}) => {
  return (

    

    <div>
       <Helmet>
                <meta charSet="utf-8" />
                <meta name="description" content={description} />
                <meta name="keywords" content={keywords} />
                <meta name="author" content={author} />
                <title>{title}</title>
                
            </Helmet>
      
      
      
      
      
      <Header/>
      <main style={{minHeight:"120vh"}}>{children}
      <Toaster/>
      </main>

      
      <Footer/>


    </div>  
    
  )
}

export default layout