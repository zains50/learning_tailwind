import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App/App.tsx'
import  Profile  from './Profile/Profile'

// createRoot(document.getElementById('root')!).render(
//   <StrictMode>
//     <App />
//   </StrictMode>,
// )



function MyButton() { 
  return ( 
    <article>
    <h1>My First Component</h1>
    <ol>
      <li>Components: UI Building Blocks</li>
      <li>Defining a Component</li>
      <li>Using a Component</li>
    </ol>
  </article>
  );
}

// export default makes the function available to other files

export default function MyApp() { 
  return ( 
    <div> 
      <h1>Welcome to my app</h1>
      <MyButton />
      <Profile />

    </div>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MyApp/>
  </StrictMode>

)
