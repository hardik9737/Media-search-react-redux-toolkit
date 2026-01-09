// import React from 'react'
// import { fetchGIF, fetchPhotos, fetchVideos } from './API/mediaApi'

// const App = () => {
//   return (
//     <div>
//       <div className='h-screen w-full'>
//         <button className='bg-green-700 px-4 py-2 m-5'
//           onClick={async () => {
//             const data = await fetchPhotos('dog')
//             console.log(data.results)

//           }}
//         >Get photo</button>

//         <button className='bg-green-700 px-4 py-2 m-5'
//           onClick={async () => {
//             const data = await fetchVideos('cat')
//             console.log(data.videos)

//           }}
//         >Get Video</button>

//         <button className='bg-green-700 px-4 py-2 m-5'
//           onClick={async () => {
//             const data = await fetchGIF('cat')
//             console.log(data.data.results)

//           }}
//         >Get GIF</button>




//       </div>
//     </div>
//   )
// }

// export default App


import React from 'react'
import { Route, Router, Routes } from 'react-router-dom'
import Homepage from './pages/Homepage'
import CollectionPage from './pages/CollectionPage'
import Navbar from './componentes/Navbar'
 import { ToastContainer } from 'react-toastify';

const App = () => {
  return (
    <>
      <div className='w-full bg-gray-800 min-h-screen text-white'>
         <Navbar/>
          <Routes>
            <Route path='/' element={<Homepage />} />
            <Route path='/collection' element={<CollectionPage />} />
          </Routes>

          
          <ToastContainer/>
       

      </div>


    </>
  )
}

export default App