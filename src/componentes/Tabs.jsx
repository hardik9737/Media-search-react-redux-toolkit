import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setActiveTab } from '../redux/features/searchSlice'

const Tabs = () => {

  const dispatch =useDispatch()

  const activeTab=useSelector((state)=>state.search.activeTab )

  const tabs=['photos','vedios','gif']
  return (
    <div className='flex gap-5 p-10'>
      {tabs.map(function(elem,ind){
        return(
           <button className={`${activeTab==elem?'bg-blue-600':'bg-gray-700'}           cursor-pointer transition active:scale-95 px-5 py-2 rounded uppercase`} key={ind} onClick={()=>{dispatch(setActiveTab(elem))}}>{elem}</button>
          )
      })}
    </div>
  )
}

export default Tabs