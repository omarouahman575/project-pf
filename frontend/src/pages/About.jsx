export default function About() {
  return (
    <div className="container mt-5 mb-5">
      <div className="row align-items-center">
        <div className="col-md-6">
          <h2 className="fw-bold">À propos de <span className="text-warning">Electroxze Store</span></h2>
          <p className="mt-4 text-muted">
            Bienvenue chez Electroxze, votre destination privilégiée pour tout ce qui est technologie et innovation. 
            Passionnés par le monde du high-tech, nous nous efforçons de dénicher pour vous les meilleurs gadgets 
            et équipements au meilleur prix.
          </p>
          <ul className="list-unstyled mt-3">
            <li><i className="bi bi-check-circle-fill text-warning"></i> Produits 100% Originaux</li>
            <li><i className="bi bi-check-circle-fill text-warning"></i> Service client réactif</li>
            <li><i className="bi bi-check-circle-fill text-warning"></i> Livraison partout au Maroc</li>
          </ul>
        </div>
        <div className="col-md-6">
          <img src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=600&q=80" 
               alt="Team" className="img-fluid rounded shadow" />
        </div>
      </div>
    </div>
  );
}