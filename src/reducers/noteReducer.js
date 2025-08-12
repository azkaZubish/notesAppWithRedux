import { createSlice, current } from "@reduxjs/toolkit";
import noteService from '../services/notes'
import { useDispatch } from "react-redux";

const initialState = [
    {
        content: 'reducer defines how redux store works',
        important: true,
        id: 1,
    },
    {
        content: 'state of store can contain any data',
        important: false,
        id: 2,
    },
]

const generateId = () => {
    return Math.floor(Math.random() * 10000) + 1;
}

//new way using createSLice function of redux toolkit

const noteSlice = createSlice({
    name: 'notes',   //we can access each action as notes/action_name
    initialState: [],
    reducers: {
        // createNote(state, action) {  //function name becomes action name and the body inside it becomes switch case for the action 
        //     const content = action.payload
        //     // state.push({     //in this function we can mutate the array the Immer tool automatically handle the changing from mutable to immutable
        //     //     content,
        //     //     important: false,
        //     //     id: generateId()
        //     // })
        //     state.push(action.payload)
        // }, //we have created a createNewNote function which takes advantage of redux thunk so reducing the need of this createNote
        toggleIdOf(state, action) {
            // const id = action.payload
            // const noteToChange = state.find(n => n.id === id)
            // const changedNote = {
            //     ...noteToChange,
            //     important: !noteToChange.important
            // }
            const changedNote = action.payload

            console.log(state)
            console.log(current(state))
            return state.map(note => note.id === changedNote.id ? changedNote : note)
        },
        appendNote(state, action) {
            state.push(action.payload)
        },
        setNote(state, action) {
            return action.payload
        }
    },
})

export const { toggleIdOf, createNote, appendNote, setNote } = noteSlice.actions;
export default noteSlice.reducer;

export const initialNotes = () => {
    return async dispatch => {
        const data = await noteService.getData();
        dispatch(setNote(data))
    }
}
// returns an async function which accepts dispatch and getState functions of redux store 
export const createNewNote = (content) => {
    return async dispatch => {
        const response = await noteService.addData(content)
        dispatch(appendNote(response))
    }
}

//old way of creating reducers using redux

// export const noteReducer = (state = [], action) => {
//     switch (action.type) {
//         case 'NEW_NOTE':
//             return [...state, action.payload]
//         case 'TOGGLE_IMP':
//             const id = action.payload.id
//             const noteToChange = state.find(n => n.id === id)
//             const changedNote = {
//                 ...noteToChange,
//                 important: !noteToChange.important
//             }
//             return state.map(note => note.id === id ? changedNote : note)
//         default:
//             return state
//     }
// }

// //action creators

// export const createNote = (content) => {
//     return {
//         type: 'NEW_NOTE',
//         payload: {
//             content,
//             important: false,
//             id: generateId()
//         }
//     }
// }

// export const toggleIdOf = (id) => {
//     return {
//         type: 'TOGGLE_IMP',
//         payload: {
//             id
//         }
//     }
// }