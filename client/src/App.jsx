import { lazy } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/layout/Layout.jsx'
import Home from './pages/Home.jsx'
import NotFound from './pages/NotFound.jsx'

const Breeds = lazy(() => import('./pages/Breeds.jsx'))
const Breed = lazy(() => import('./pages/Breed.jsx'))
const Compare = lazy(() => import('./pages/Compare.jsx'))
const Anatomy = lazy(() => import('./pages/Anatomy.jsx'))
const Article = lazy(() => import('./pages/Article.jsx'))
const History = lazy(() => import('./pages/History.jsx'))
const Coats = lazy(() => import('./pages/Coats.jsx'))
const Facts = lazy(() => import('./pages/Facts.jsx'))
const About = lazy(() => import('./pages/About.jsx'))

export default function App() {
  return <BrowserRouter>
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="breeds" element={<Breeds />} />
        <Route path="breeds/:slug" element={<Breed />} />
        <Route path="compare" element={<Compare />} />
        <Route path="anatomy" element={<Anatomy />} />
        <Route path="care" element={<Article slug="care" />} />
        <Route path="behaviour" element={<Article slug="behaviour" />} />
        <Route path="history" element={<History />} />
        <Route path="coat-colours" element={<Coats />} />
        <Route path="facts" element={<Facts />} />
        <Route path="about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  </BrowserRouter>
}
