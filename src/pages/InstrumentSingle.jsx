import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

export const InstrumentSingle = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [hangszer, setHangszer] = useState(null);
  useEffect(() => {
    axios.get(`http://localhost:3001/instruments/${id}`)
      .then((res) => setHangszer(res.data))
      .catch((err) => console.error("Hiba:", err));
  }, [id]);

  if (!hangszer) return <div className="text-center py-5">Betöltés...</div>
  return (
    <div className="container py-5 text-center">
      <div className="card mx-auto shadow-lg" style={{ maxWidth: '500px' }}>
        <img src={hangszer.imageURL} className="card-img-top p-4" alt={hangszer.name} />
        <div className="card-body">
          <h2>{hangszer.name}</h2>
          <p className="lead">Márka: {hangszer.brand}</p>
          <p className="h4 text-success">{hangszer.price.toLocaleString()} Ft</p>
          <p>Raktáron: {hangszer.quantity} db</p>
          <div className="mt-4">
            <button className="btn btn-secondary me-2" onClick={() => navigate('/')}>
              <i className="bi bi-arrow-left-square"></i> Vissza
            </button>
          
          </div>
        </div>
      </div>
    </div>
  );
};