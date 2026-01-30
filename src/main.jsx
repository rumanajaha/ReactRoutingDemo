import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, createRoutesFromElements, RouterProvider ,Route} from 'react-router-dom'
import Layout from './Layout.jsx';
import Home from './Components/Home.jsx';
import About from './Components/About.jsx';
import ContactUs from './Components/ContactUs.jsx';
import Movies from './Components/Movies.jsx';
import User from './Components/User/User.jsx';
// so we will use RouterProvider to render our routes
// we need to create a router first
// creating a basic router 
// use createBrowserRouter function which takes an array of route objects
// each route object contains at least two properties : path and element
// const router = createBrowserRouter([
//   {
//     path:'/',
//     // so here we need to specify the element to be rendered when this path is matched
//     element : <Layout />,
//     children:[
//       // index true means default route (/)
//       {index:true,element:<Home />},{
//         path:"about",element: <About />
//       },{
//         path:"movies",element:<Movies />

//       },{
//         path:"contact",element:<ContactUs />
//       }
//     ]
//   },

// ])
const router = createBrowserRouter(
  // instead of array 
  createRoutesFromElements(
    <Route path='/' element = {<Layout/>}>
      {/* this will be bit easy becuase nesting is more straightforward
       */}
      <Route index element={<Home/>}/>
      <Route path='about' element={<About/>}/>
      <Route path='movies' element={<Movies/>}/>
      <Route path='contact' element={<ContactUs/>}/>
      <Route path='profile/:userId' element={<User/>}/>
       <Route path='*' element={<h1>404 Not Found</h1>}/>
    </Route>
  )
)
createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App />  we wont render app.jsx*/}
     {/* // instead we will render RouterProvider and pass the router we created as a prop */} 
    <RouterProvider router={router}/>
  </StrictMode>,
)
