import { useSelector, useDispatch } from "react-redux";
import noteReducer, { createNote, toggleIdOf, setNote } from "./reducers/noteReducer";
import NoteFilter from "./NoteFilter";
import noteService from './services/notes'
import { useEffect } from "react";
import { initialNotes, createNewNote} from "./reducers/noteReducer";

export default function NotesApp() {
    const dispatch = useDispatch()

    useEffect(() => {
       dispatch(initialNotes())
    }, [])

    const notes = useSelector(state => {
        if (state.filter === 'ALL') {
            return state.notes
        }
        return state.filter === 'IMP'
            ? state.notes.filter(note => note.important)
            : state.notes.filter(note => !note.important)
    })


    const addNote = async(e) => {
        e.preventDefault()
        const content = e.target.note.value
        e.target.note.value = ''
        dispatch(createNewNote(content))
    }

    const toggleImportance = async (id) => {
        const noteToChange = notes.find(n => n.id === id)
        const response = await noteService.toggleImp(noteToChange)
        dispatch(toggleIdOf(response))
    }


    return (
        <div>
            <div>
                <ul>
                    {notes.map(note => {
                        return (<li key={note.id} onClick={() => toggleImportance(note.id)} style={{ color: note.important ? "red" : "black" }}>
                            {note.content}
                        </li>)
                    })}
                </ul>
            </div>
            <form onSubmit={addNote}>
                <input type="text" name="note" />
                <button type="submit">Add Note</button>
            </form>
            <NoteFilter/>
        </div>
    )
}