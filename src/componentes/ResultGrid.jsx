import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchGIF, fetchPhotos, fetchVideos } from '../API/mediaApi'
import { setError, setLoding, setResults } from '../redux/features/searchSlice'
import ResultCard from './ResultCard'

const ResultGrid = () => {
  const dispatch = useDispatch()
  const { query, activeTab, results } = useSelector((store) => store.search)

  useEffect(() => {
    const getData = async () => {
      try {
        dispatch(setLoding())
        let data = []

        if (activeTab === 'photos') {
          const response = await fetchPhotos(query)
          data = response.results.map((item) => ({
            id: item.id,
            type: 'photo',
            title: item.alt_description || 'Photo',
            thumbnail: item.urls.small,
            src: item.urls.full,
            url: item.links.html,
          }))
        }

        if (activeTab === 'vedios') {
          const response = await fetchVideos(query)
          data = response.videos.map((item) => ({
            id: item.id,
            type: 'video',
            title: item.user.name || 'Video',
            thumbnail: item.image,
            src: item.video_files[0].link,
            url: item.url,
          }))
        }

        if (activeTab === 'gif') {
          const response = await fetchGIF(query)
          data = response.data.results.map((item) => ({
            id: item.id,
            type: 'gif',
            title: item.title || 'GIF',
            thumbnail: item.media_formats.tinygif.url,
            src: item.media_formats.gif.url,
            url: item.url,
          }))
        }

        dispatch(setResults(data))
      } catch (err) {
        console.error(err)
        dispatch(setError('Failed to load data'))
      }
    }

    if (query) getData()
  }, [query, activeTab, dispatch])

  return (
    <div
      className="
        w-full max-w-full mx-auto
        grid
        gap-6
        px-4 sm:px-6 lg:px-8
        grid-cols-1
        sm:grid-cols-2
        lg:grid-cols-3
        xl:grid-cols-4
      "
    >
      {results.map((item) => (
        <ResultCard key={item.id} item={item} />
      ))}
    </div>
  )
}

export default ResultGrid
