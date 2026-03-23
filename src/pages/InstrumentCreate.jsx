import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export const InstrumentCreate = () => {
  const navigate = useNavigate();
  const [ujHangszer, setUjHangszer] = useState({
    id: Math.random().toString(36).substr(2, 9),
    name: '', brand: '', price: 0, quantity: 0, imageURL: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post('http://localhost:3001/instruments', ujHangszer)
      .then((res) => {
        alert("Sikeres mentés! Válasz: " + res.statusText);
        navigate('/');
      })
      .catch((err) => {
        console.error("Hiba történt:", err);
      });
  };

  return (
    <div className="container py-5">
      <div className="card p-4 mx-auto shadow" style={{ maxWidth: '500px' }}>
        <h3 className="text-center mb-4">Új hangszer rögzítése</h3>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <input type="text" className="form-control" placeholder="Hangszer neve" required
              onChange={(e) => setUjHangszer({ ...ujHangszer, name: e.target.value })} />
          </div>
          <div className="mb-3">
            <input type="text" className="form-control" placeholder="Márka" required
              onChange={(e) => setUjHangszer({ ...ujHangszer, brand: e.target.value })} />
          </div>
          <div className="mb-3">
            <input type="number" className="form-control" placeholder="Ár (Ft)" required
              onChange={(e) => setUjHangszer({ ...ujHangszer, price: Number(e.target.value) })} />
          </div>
          <div className="mb-3">
            <input type="number" className="form-control" placeholder="Mennyiség" required
              onChange={(e) => setUjHangszer({ ...ujHangszer, quantity: Number(e.target.value) })} />
          </div>
          <div className="mb-3">
            <input type="text" className="form-control" placeholder="Kép URL" required
              onChange={(e) => setUjHangszer({ ...ujHangszer, imageURL: e.target.value })} />
          </div>
          <button type="submit" className="btn btn-primary w-100">
            <i className="bi bi-plus-circle"></i> Mentés
          </button>
        </form>
      </div>
    </div>
  );
};