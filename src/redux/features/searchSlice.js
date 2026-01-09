import { createSlice } from "@reduxjs/toolkit";
import { Activity } from "react";

export const searchSlice = createSlice({
  name: "search",
  initialState: {
    query:"",
    activeTab: 'photos',
    results: [],
    loading: false,
    error: null
  },
  reducers: {
    setQuery(state, action) {
      state.query = action.payload
    },
    setActiveTab(state, action) {
      state.activeTab = action.payload
    },
    setResults(state, action) {
      state.results = action.payload
      state.loading=false
    },
    setLoding(state) {
      state.loading = true
      state.error=null
    },
    setError(state, action) {
      state.error = action.payload
      state.loading=false
    },
    clearResults(state){
      state.results= []
    }

  }
})

export const {setQuery,setActiveTab,setResults,setLoding,setError,clearResults} =searchSlice.actions

export default searchSlice.reducer