import { configureStore } from '@reduxjs/toolkit'
import  noteReducer  from './reducers/noteReducer.js'
import filterReducer  from './reducers/filterReducer.js'
import { createStore, combineReducers } from "redux"


// const reducer = combineReducers({
//     notes: noteReducer,
//     filter: filterReducer
// })

// const store = createStore(reducer)

const store = configureStore({
    reducer: {
        notes : noteReducer,
        filter : filterReducer
    }
})

export default store