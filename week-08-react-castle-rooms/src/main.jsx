import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import MessageProvider from './context/messageProvider.jsx'

createRoot(document.getElementById('root')).render(
  // <StrictMode>
  //   <App />
  // </StrictMode>,

  <MessageProvider>
    <App />
  </MessageProvider>,
)
