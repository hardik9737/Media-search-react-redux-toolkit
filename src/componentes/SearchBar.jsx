import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { setQuery } from '../redux/features/searchSlice'

const SearchBar = () => {
  const [text, setText] = useState('')
  const dispatch = useDispatch()

  const submitHandlet = (e) => {
    e.preventDefault()
    dispatch(setQuery(text))
    setText('')
  }

  return (
    <>
      <form
        onSubmit={submitHandlet}
        className="
          flex flex-col sm:flex-row
          items-stretch sm:items-center
          gap-3 sm:gap-5
          p-4 sm:p-8 lg:p-10
          bg-(--c3)
        "
      >
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Search anything..."
          required
          className="
            w-full
            border border-white/30
            bg-transparent
            px-4 py-2.5
            text-base sm:text-lg lg:text-xl
            text-white placeholder-white/60
            rounded-lg
            outline-none
            focus:border-white
            transition
          "
        />

        <button
          className="
            border border-white/40
            px-6 py-2.5
            text-base sm:text-lg lg:text-xl
            text-white
            rounded-lg
            hover:bg-white/10
            active:scale-95
            transition
            whitespace-nowrap
          "
        >
          Search
        </button>
      </form>
    </>
  )
}

export default SearchBar
