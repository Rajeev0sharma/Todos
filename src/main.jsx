import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Todo } from './TodoApp/Todo.jsx'
import { Clock } from './TodoApp/Clock.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    <Todo/>
    {/* <Clock/> */}
  </StrictMode>,
)
