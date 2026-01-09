import React from 'react'
import { useDispatch } from 'react-redux'
import { addCollection, addedToast } from '../redux/features/collectionSlice'

const ResultCard = ({ item }) => {
  const dispatch = useDispatch()

  const addToCollection = () => {
    dispatch(addCollection(item))
    dispatch(addedToast())
  }

  return (
    <div className="relative w-full h-72 sm:h-80 bg-white rounded-xl overflow-hidden">

      <a
        target="_blank"
        rel="noreferrer"
        href={item.url}
        className="h-full block"
      >
        {item.type === 'photo' && (
          <img
            className="h-full w-full object-cover object-center"
            src={item.src}
            alt={item.title}
          />
        )}

        {item.type === 'video' && (
          <video
            className="h-full w-full object-cover object-center"
            autoPlay
            loop
            muted
            src={item.src}
          />
        )}

        {item.type === 'gif' && (
          <img
            className="h-full w-full object-cover object-center"
            src={item.src}
            alt={item.title}
          />
        )}
      </a>

      <div className="absolute bottom-0 w-full px-3 sm:px-4 py-4 sm:py-6 bg-black/40 text-white flex justify-between items-center">
        <h2 className="text-sm sm:text-lg font-semibold capitalize h-12 sm:h-14 overflow-hidden">
          {item.title}
        </h2>
        <button
          onClick={() => addToCollection(item)}
          className="bg-indigo-600 text-white px-2 sm:px-3 py-1 text-sm sm:text-base font-medium rounded active:scale-95"
        >
          Save
        </button>
      </div>
    </div>
  )
}

export default ResultCard
