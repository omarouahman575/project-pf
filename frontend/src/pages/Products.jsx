import { useEffect, useState } from "react";
import axios from "axios";
import "../style/product.css";

axios.defaults.withCredentials = true;
axios.defaults.baseURL = 'http://127.0.0.1:8000';

export default function Products() {
    const [grouped, setGrouped] = useState({});

    useEffect(() => {
        axios.get('/products/index')
            .then((res) => {
                const groups = {};
                res.data.products.forEach((p) => {
                    const catId   = p.category ? p.category.id   : 0;
                    const catName = p.category ? p.category.name : 'Sans catégorie';

                    if (!groups[catId]) groups[catId] = { name: catName, products: [] };
                    groups[catId].products.push(p);
                });
                setGrouped(groups);
            })
            .catch((err) => console.log(err));
    }, []);


    const addToCart = (productId, productTitle, productPrice, productImage) => {
      const user = JSON.parse(localStorage.getItem("user"));
      if (!user) {
         window.location.href = '/login';
         return;
      }

    
      const cart = JSON.parse(localStorage.getItem("cart")) || [];

    
      const exists = cart.find((item) => item.product_id === productId);

      if (exists) {
        exists.quantity += 1; // ← zid quantity
      } else {
        cart.push({
            product_id: productId,
            title: productTitle,
            price: productPrice,
            image: productImage,
            quantity: 1
        });
      }

      localStorage.setItem("cart", JSON.stringify(cart));
      alert("Produit ajouté au panier ✅");
    }

    










    return (
        <div className="products-container">
            <h2 className="page-title">Nos Produits</h2>

            {Object.entries(grouped).map(([catId, { name, products }]) => (
                <div key={catId} className="cat-group">
                    <h3 className="cat-group-title">{name}</h3>

                    <div className="products-grid">
                        {products.map((v) => (
                            <div className="product-card" key={v.id}>
                                <div className="card-image-wrapper">
                                    {v.image ? (
                                        <img
                                            src={`http://127.0.0.1:8000/storage/${v.image}`}
                                            alt={v.title}
                                            className="card-img"
                                        />
                                    ) : (
                                        <div className="card-no-image">📦</div>
                                    )}
                                </div>
                                <div className="card-info">
                                    <h3 className="card-title">TiTle : {v.title}</h3>
                                    <div className="card-footer">
                                        <span>Price : </span><span className="card-price"> {v.price} DH</span>
                                        <p> stock : {v.stock}</p>
                                        <br></br>
                                        <button 
                                           onClick={() => addToCart(v.id, v.title, v.price, v.image)} 
                                           className="btn-cart"
                                        >
                                          🛒 Ajouter au panier
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
}