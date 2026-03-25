import { useState, useEffect } from 'react';
import axios from 'axios';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ title: '', price: '', description: '', url: '' });

  const getProducts = async () => {
    try {
      const res = await axios.get('http://localhost:5000/products');
      setProducts(res.data);
    } catch (err) {
      console.error("Ma'lumot olishda xato:", err);
    }
  };

  useEffect(() => { getProducts(); }, []);

  const addProduct = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/products', formData);
      getProducts();
      setShowModal(false);
      setFormData({ title: '', price: '', description: '', url: '' });
    } catch (err) {
      alert("Qo'shishda xatolik yuz berdi");
    }
  };

  const deleteProduct = async (id) => {
    if (window.confirm("O'chirilsinmi?")) {
      try {
        await axios.delete(`http://localhost:5000/products/${id}`);
        getProducts();
      } catch (err) {
        console.error("O'chirishda xato:", err);
      }
    }
  };

  return (
    <div className="main-container">
      <div className="header-box">
        <h1 className="title">Bizning Mahsulotlar</h1>
        <button className="open-modal-btn" onClick={() => setShowModal(true)}>+ Qo'shish</button>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>Yangi Mahsulot</h2>
              <button onClick={() => setShowModal(false)} className="close-x">&times;</button>
            </div>
            <form onSubmit={addProduct} className="add-form">
              <input 
                type="text" 
                placeholder="Nomi" 
                value={formData.title}
                onChange={e => setFormData({...formData, title: e.target.value})} 
                required 
              />
              <input 
                type="number" 
                placeholder="Narxi" 
                value={formData.price}
                onChange={e => setFormData({...formData, price: e.target.value})} 
                required 
              />
              <input 
                type="text" 
                placeholder="Rasm URL" 
                value={formData.url}
                onChange={e => setFormData({...formData, url: e.target.value})} 
              />
              <textarea 
                placeholder="Tavsif" 
                value={formData.description}
                onChange={e => setFormData({...formData, description: e.target.value})}
              ></textarea>
              <button type="submit" className="add-btn">Saqlash</button>
            </form>
          </div>
        </div>
      )}

      <div className="product-list">
        {products.map(p => (
          <div key={p.id} className="product-card">
            <img 
              src={p.url || 'https://via.placeholder.com/150'} 
              alt={p.title} 
              style={{ width: '100%', height: '200px', objectFit: 'contain' }} 
            />
            <h3>{p.title}</h3>
            
            {/* MANA SHU YERDA TAVSIF CHIQADI */}
            <p className="product-description" style={{ color: '#666', margin: '10px 0' }}>
              {p.description}
            </p>
            
            <p className="price" style={{ fontWeight: 'bold', color: '#2ecc71' }}>
              ${p.price}
            </p>
            
            <button onClick={() => deleteProduct(p.id)} className="delete-btn">
              O'chirish
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;