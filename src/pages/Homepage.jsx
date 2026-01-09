import React from 'react'
import SearchBar from '../componentes/SearchBar'
import Tabs from '../componentes/Tabs'
import ResultGrid from '../componentes/ResultGrid'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'




const Homepage = () => {

  const {query}=useSelector((store)=>store.search)
  return (
    <div>
     
      <SearchBar />


      {query != '' ? <div><Tabs />  <ResultGrid /></div> : ''}
      
    </div>
  )
}

export default Homepage