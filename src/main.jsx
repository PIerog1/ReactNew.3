import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import DateTimeCard from './Components/DateTIme.jsx';
import CodeSnippet from './Components/CodeSnippet.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <h1>3.3</h1>
    <DateTimeCard />
    <h1>3.4</h1>
    <CodeSnippet title="Hello World" language="JavaScript" />
  </StrictMode>,
)
