import { setFilter } from "./reducers/filterReducer";
import { useDispatch } from "react-redux";

export default function NoteFilter() {

    const dispatch = useDispatch()

    const changeFilter = (filter) => {
        dispatch(setFilter(filter))
    }

    return (
        <div>
            <input type="radio" name="filter" onClick={() => changeFilter('ALL')} /> Show All
            <input type="radio" name="filter" onClick={() => changeFilter('IMP')} /> Important
            <input type="radio" name="filter" onClick={() => changeFilter('NON_IMP')} /> Non-Important
        </div>
    )
}