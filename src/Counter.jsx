import { createStore } from "redux"
import { useSelector, useDispatch } from "react-redux";


// const counterReducer = (state = 0, action) => {
//     switch (action.type) {
//         case 'INCREMENT':
//             return state + 1;
//         case 'DECREMENT':
//             return state - 1;
//         case 'ZERO':
//             return 0;
//         default:
//             return state;
//     }
// }



export default function Counter() {
    const count = useSelector(state => state)
    const dispatch = useDispatch()
    return (
        <div>
            <div>
                {count}
            </div>
            <div>
                <button onClick={e => dispatch({ type: 'INCREMENT' })}>Increment</button>
            </div>
            <div>
                <button onClick={e => dispatch({ type: 'DECREMENT' })}>Decrement</button>
            </div>
            <div>
                <button onClick={e => dispatch({ type: 'ZERO' })}>Reset</button>
            </div>
        </div>
    )
}