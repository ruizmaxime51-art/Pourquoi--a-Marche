// Carte produit affilié pour les pages outils (rendue côté serveur).
export default function ToolAffiliateCard({ product, label }) {
  if (!product) return null;
  return (
    <div className="cta-block">
      <div className="cta-text">
        <strong>{product.nom}</strong>
        <span>{product.descriptif}</span>
      </div>
      <div className="cta-action">
        <a className="cta-button" href={product.url} target="_blank" rel="nofollow sponsored noopener noreferrer">
          {label} →
        </a>
        <span className="cta-reassurance">{product.reassurance}</span>
      </div>
    </div>
  );
}
