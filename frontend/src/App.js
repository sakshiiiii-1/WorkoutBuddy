// import { BrowserRouter , Routes, Route} from 'react-router-dom';
// //pages and components
// import Home from './pages/Home';
// import Signup from './pages/Signup';
// import Login from './pages/Login';
// import Navbar from './components/Navbar';

// function App() {
//   return (
//     <div className="App">
//       <BrowserRouter>
//       <Navbar/>
//         <div className="pages">
//           <Routes>
//             <Route
//               path="/"
//               element={<Home/>}
//             />
//               <Route
//               path="/login"
//               element={<Login/>}
//               />  
//               <Route
//               path="/signup"
//               element={<Signup/>}
//               />
//           </Routes>
//           </div>
//       </BrowserRouter>
//     </div>
//   );
// }

// export default App;

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useAuthContext } from './hooks/useAuthContext'

// pages & components
import Home from './pages/Home'
import Signup from './pages/Signup'
import Login from  './pages/Login'
import Navbar from './components/Navbar'

function App() {
  const { user } = useAuthContext()

  return (
    <div className="App">
      <BrowserRouter>
        <Navbar />
        <div className="pages">
          <Routes>

            {/* PROTECTED HOME */}
            <Route
              path="/"
              element={user ? <Home /> : <Navigate to="/login" />}
            />

            {/* PUBLIC ROUTES */}
            <Route
              path="/login"
              element={!user ? <Login /> : <Navigate to="/" />}
            />

            <Route
              path="/signup"
              element={!user ? <Signup /> : <Navigate to="/" />}
            />

          </Routes>
        </div>
      </BrowserRouter>
    </div>
  )
}

export default App
