import { useEffect, useState } from "react";
import axios from "axios";
import '../style/Category.css';

axios.defaults.withCredentials = true;
axios.defaults.baseURL = 'http://127.0.0.1:8000';

const CAT_ICONS = {
    'cable': '⚡',
    'luminaires': '💡',
    'tableaux': '🛡️',
    'prises': '🔌',
};

export default function Category() {
    const [categories, setCategorys] = useState([]);

    useEffect(() => {
        axios.get('/categorys')
            .then((res) => setCategorys(res.data.categories))
            .catch((err) => console.log(err));
    }, []);

    return (
        <div className="cat-section">
            <h2 className="cat-title">Catégories</h2>
            <div className="cat-grid">
                {categories.map((cat) => (
                    <div key={cat.id} className="cat-card">
                        <div className="cat-icon">
                            {CAT_ICONS[cat.name] || '📦'}
                        </div>
                        <p className="cat-name">{cat.name}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}