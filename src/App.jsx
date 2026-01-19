// import { Routes, Route } from 'react-router-dom'
// import Footer from './components/Footer/Footer'
// import Header from './components/Header/Header'
// import ProtectedRoute from './components/ProtectedRoute'
// import About from './pages/About/About'
// import AdminLogin from './pages/AdminLogin/AdminLogin'
// import AdminPanel from './pages/AdminPanel/AdminPanel'
// import Cart from './pages/Cart/Cart'
// import Contacts from './pages/Contacts/Contacts'
// import Home from './pages/Home/Home'
// import ProductDetail from './pages/ProductDetail/ProductDetail'
// import Team from './pages/Team/Team'
// import { AuthProvider } from './context/AuthContext'
// import { LanguageProvider } from './context/LanguageContext'
// import { FavoritesProvider } from './context/FavoritesContext'
// import Favorites from './pages/Favorites/Favorites'
// import './App.css'

// function App() {
//   return (
//     <LanguageProvider>
//       <AuthProvider>
//         <FavoritesProvider>
//           <div className="app">
//             <Header />
//             <main className="main-content">
//               <Routes>
//                 <Route path="/" element={<Home />} />
//                 <Route path="/about" element={<About />} />
//                 <Route path="/contacts" element={<Contacts />} />
//                 <Route path="/team" element={<Team />} />
//                 <Route path="/product/:id" element={<ProductDetail />} />
//                 <Route path="/cart" element={<Cart />} />
//                 <Route path="/favorites" element={<Favorites />} />

//                 <Route path="/admin-login" element={<AdminLogin />} />
//                 <Route
//                   path="/admin"
//                   element={
//                     <ProtectedRoute>
//                       <AdminPanel />
//                     </ProtectedRoute>
//                   }
//                 />
//               </Routes>
//             </main>
//             <Footer />
//           </div>
//         </FavoritesProvider>
//       </AuthProvider>
//     </LanguageProvider>
//   )
// }

// export default App

// App.js
// App.js
// App.js
import { Route, Routes } from 'react-router-dom'
import Footer from './components/Footer/Footer'
import Header from './components/Header/Header'
import ProtectedRoute from './components/ProtectedRoute'
import About from './pages/About/About'
import AdminLogin from './pages/AdminLogin/AdminLogin'
import AdminPanel from './pages/AdminPanel/AdminPanel'
import Cart from './pages/Cart/Cart'
import Contacts from './pages/Contacts/Contacts'
import Home from './pages/Home/Home'
import ProductDetail from './pages/ProductDetail/ProductDetail'
import Products from './pages/Products/Products'
import Team from './pages/Team/Team'

import './App.css'
import { FavoritesProvider } from './context/FavoritesContext'
import { LanguageProvider } from './context/LanguageContext'
import Favorites from './pages/Favorites/Favorites'

// Компонент для безопасного отображения картинок с fallback
export const ImageWithFallback = ({ src, alt, width = 300, height = 300 }) => {
	const fallback = `https://dummyimage.com/${width}x${height}/cccccc/000000&text=No+Image`
	return (
		<img
			src={src}
			alt={alt}
			width={width}
			height={height}
			onError={e => {
				e.target.onerror = null
				e.target.src = fallback
			}}
		/>
	)
}

function App() {
	return (
		<LanguageProvider>
			<FavoritesProvider>
				<div className='app'>
					<Header />
					<main className='main-content'>
						<Routes>
							<Route path='/' element={<Home />} />
							<Route path='/about' element={<About />} />
							<Route path='/contacts' element={<Contacts />} />
							<Route path='/team' element={<Team />} />
							<Route path='/product/:id' element={<ProductDetail />} />
							<Route path='/cart' element={<Cart />} />
							<Route path='/products' element={<Products />} />

							<Route path='/favorites' element={<Favorites />} />
							<Route path='/admin-login' element={<AdminLogin />} />
							<Route
								path='/admin'
								element={
									<ProtectedRoute>
										<AdminPanel />
									</ProtectedRoute>
								}
							/>
						</Routes>
					</main>
					<Footer />
				</div>
			</FavoritesProvider>
		</LanguageProvider>
	)
}

export default App
