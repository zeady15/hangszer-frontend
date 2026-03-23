import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import axios from 'axios';

const HangszerKartya = ({ elemek }) => (
  <div className="row g-4">
    {elemek.map((elem) => (
      <div className="col-md-6 col-lg-4" key={elem.id}>
        <div className="card h-100 shadow-sm text-center">
          <img 
            src={elem.imageURL} 
            className="card-img-top p-3" 
            alt={elem.name} 
            style={{ height: '200px', objectFit: 'contain' }} 
          />
          <div className="card-body">
            <h5 className="card-title">Név: {elem.name}</h5>
            <p className="card-text text-muted">{elem.brand}</p>
            <p className="card-text fw-bold">Ár: {elem.price.toLocaleString()} Ft</p>
            <div className="btn-group" role="group">
              <NavLink to={`/instruments/${elem.id}`} className="btn btn-outline-info" title="Részletek">
                <i className="bi bi-eye"></i>
              </NavLink>
        
            </div>
          </div>
        </div>
      </div>
    ))}
  </div>
);

export const InstrumentList = () => {
  const [adatok, setAdatok] = useState([]);
  useEffect(() => {
    axios.get('http://localhost:3001/instruments')
      .then((res) => setAdatok(res.data))
      .catch((err) => console.error("Hiba a lekérdezésnél:", err));
  }, []);

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12">
          <h2 className="text-center mb-5">Hangszerek kínálata</h2>
          <HangszerKartya elemek={adatok} />
        </div>
      </div>
    </div>
  );
};