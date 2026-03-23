import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import{InstrumentList} from './pages/InstrumentList';
import {InstrumentSingle} from './pages/InstrumentSingle';
import {InstrumentCreate} from './pages/InstrumentCreate';

function App() {
  return (
    <Router>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark mb-4">
        <div className="container">
          <Link className="navbar-brand" to="/">Hangszerbolt</Link>
          <div className="navbar-nav">
            
            <Link className="btn btn-outline-success ms-lg-3" to="/uj-hangszer">Új hangszer</Link>
          </div>
        </div>
      </nav>

      <div className="container">
        <Routes>
          <Route path="/" element={<InstrumentList />} />
          <Route path="/instruments/:id" element={<InstrumentSingle />} />
          <Route path="/uj-hangszer" element={<InstrumentCreate />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;