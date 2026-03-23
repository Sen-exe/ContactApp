import React from 'react';
import { Route,Routes } from 'react-router-dom';
import Home from './pages/Home.jsx';
import ShowDetails from './pages/ShowDetails.jsx';
import NotFound from './components/404Notfound/404Notfound';


const App = () => {
  return (
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/books/details/:id' element={<ShowDetails />} />
      <Route path='*' element={<NotFound />} />
    </Routes>
  );
};

export default App