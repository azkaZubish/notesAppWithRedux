import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Provider } from 'react-redux';
import store from './store.js';


// function App() {
//     return (
//         <div>
//             <div>
//                 {store.getState()}
//             </div>
//             <div>
//                 <button onClick={e => store.dispatch({ type: 'INCREMENT' })}>Increment</button>
//             </div>
//             <div>
//                 <button onClick={e => store.dispatch({ type: 'DECREMENT' })}>Decrement</button>
//             </div>
//             <div>
//                 <button onClick={e => store.dispatch({ type: 'ZERO' })}>Reset</button>
//             </div>
//         </div>
//     )
// }
const root = createRoot(document.getElementById('root'))

const renderApp = () => {
    root.render(
        <Provider store = {store}>
            <StrictMode>
                <App />
            </StrictMode>
        </Provider>
    )
}

renderApp();
store.subscribe(renderApp)
