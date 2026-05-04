import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import '../App.css';
import { BASE_URL } from '../config';

export default function SingleView() {
  const { id } = useParams(); // ✅ get id from URL
  const [product, setProduct] = useState(null);

  const fetchProductById = async (id) => {
    const res = await fetch(`${BASE_URL}/products/${id}`);
    const data = await res.json();
    return data;
  };

  useEffect(() => {
    const getProduct = async () => {
      const data = await fetchProductById(id);
      setProduct(data);
    };
    getProduct();
  }, [id]); // ✅ only id needed

  if (!product) {
    return <div className="loading-spinner"></div>;
  }

  return (
    <article className="bg-white center mw7 ba b--black-10 mv4">
      <div className="pv2 ph3">
        <h1 className="f4">{product.title}</h1>
      </div>

      <div className="pa3 flex justify-between">
        <div className="mw6">
          <h2 className="f6 ttu tracked">Product ID: {id}</h2>
          <p className="lh-title">{product.description}</p>
        </div>
        <div className="gray db pv2">
          ❤️ <span>{product.rating?.count || 0}</span>
        </div>
      </div>

      <div className="pa3 flex justify-end">
        <span className="ma2 f4">${product.price}</span>
      </div>
    </article>
  );
}