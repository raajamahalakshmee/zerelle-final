import { Heart, ShoppingCart, Star, Plus } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

const PLACEHOLDER_IMG = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='300'><rect fill='%23F4E2D8' width='100%' height='100%'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' fill='%236F4E37' font-size='16'>Image unavailable</text></svg>";
const INR_RATE = 83; // Approx USD->INR rate
const formatINRFromCents = (cents) => {
  const usd = (Number(cents || 0) / 100) || 0;
  const inr = usd * INR_RATE;
  try {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(inr);
  } catch (_) {
    return `₹${Math.round(inr).toLocaleString('en-IN')}`;
  }
};

const ProductCard = ({ product, onAddToWishlist, onAddToCart, onAddToRoutine }) => {
  const [isWishlisted, setIsWishlisted] = useState(false);

  const handleWishlistClick = () => {
    setIsWishlisted(!isWishlisted);
    onAddToWishlist?.(product);
  };

  const handleCartClick = () => {
    onAddToCart?.(product);
  };

  const imageSrc = product.image || product.image_url || null;
  const externalLink = product.purchase_link || product.purchaseLink;
  const hasId = !!product.id;

  return (
    <div className="card group hover:shadow-lg transition-all duration-300">
      <div className="relative overflow-hidden rounded-lg mb-4">
        {imageSrc ? (
          hasId ? (
            <Link to={`/products/${product.id}`}>
              <img
                src={imageSrc}
                alt={product.name}
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300 bg-white"
                onError={(e) => { e.currentTarget.src = 'https://via.placeholder.com/400x300?text=Product'; }}
                loading="lazy"
              />
            </Link>
          ) : externalLink ? (
            <a href={externalLink} target="_blank" rel="noopener noreferrer">
              <img
                src={imageSrc}
                alt={product.name}
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300 bg-white"
                onError={(e) => { e.currentTarget.src = 'https://via.placeholder.com/400x300?text=Product'; }}
                loading="lazy"
              />
            </a>
          ) : (
            <img
              src={imageSrc}
              alt={product.name}
              className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300 bg-white"
              onError={(e) => { e.currentTarget.src = 'https://via.placeholder.com/400x300?text=Product'; }}
              loading="lazy"
            />
          )
        ) : (
          <div className="w-full h-48 bg-brand-tortilla flex items-center justify-center text-brand-coffee-light">
            Image coming soon
          </div>
        )}
        <button
          onClick={handleWishlistClick}
          className={`absolute top-3 right-3 p-2 rounded-full transition-colors ${
            isWishlisted 
              ? 'bg-red-500 text-white' 
              : 'bg-white/80 text-brand-coffee hover:bg-white'
          }`}
        >
          <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>
      </div>

      <div className="space-y-3">
        <div>
          <h3 className="font-semibold text-brand-coffee line-clamp-2">
            {hasId ? (
              <Link to={`/products/${product.id}`} className="hover:underline">
                {product.name}
              </Link>
            ) : externalLink ? (
              <a href={externalLink} target="_blank" rel="noopener noreferrer" className="hover:underline">
                {product.name}
              </a>
            ) : (
              <span>{product.name}</span>
            )}
          </h3>
          <p className="text-sm text-brand-coffee-light">
            {product.brand}
          </p>
        </div>

        {/* Ratings and reviews */}
        {product.rating && (
          <div className="flex items-center space-x-2">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${
                    i < Math.round(product.rating)
                      ? 'text-yellow-400 fill-current'
                      : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-brand-coffee">
              ★ {Number(product.rating).toFixed ? Number(product.rating).toFixed(1) : product.rating}
              {typeof product.reviews !== 'undefined' && (
                <span className="text-brand-coffee-light"> | {product.reviews} reviews</span>
              )}
            </span>
          </div>
        )}

        {/* Short description or benefits */}
        {(product.description || product.benefits) && (
          <p className="text-sm text-brand-coffee-light line-clamp-2">
            {product.description || product.benefits}
          </p>
        )}
        {product.benefits && (
          <div className="text-xs text-brand-coffee bg-brand-tortilla rounded px-2 py-1 inline-block">
            Recommended: {product.benefits}
          </div>
        )}

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            {product.originalPrice && (
              <span className="text-sm text-gray-400 line-through">
                {formatINRFromCents(product.originalPrice)}
              </span>
            )}
            <span className="font-bold text-brand-coffee">
              {formatINRFromCents(product.price)}
            </span>
          </div>
          <div className="flex items-center space-x-2">
            {onAddToRoutine && (
              <button
                onClick={() => onAddToRoutine(product)}
                className="btn-secondary py-2 px-3 text-sm flex items-center space-x-1"
                title="Add to Routine"
                aria-label={`Add ${product.name} to routine`}
              >
                <Plus className="h-4 w-4" />
                <span>Routine</span>
              </button>
            )}
            <button
              onClick={handleCartClick}
              className="btn-secondary py-2 px-3 text-sm flex items-center space-x-1"
              aria-label={`Add ${product.name} to cart`}
            >
              <ShoppingCart className="h-4 w-4" />
              <span>Add</span>
            </button>
            {product.purchase_link || product.purchaseLink ? (
              <a
                href={product.purchase_link || product.purchaseLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary py-2 px-4 text-sm"
                aria-label={`Buy ${product.name}`}
              >
                Buy Now
              </a>
            ) : (
              product.id ? (
                <Link
                  to={`/products/${product.id}`}
                  className="btn-primary py-2 px-4 text-sm"
                  aria-label={`View ${product.name}`}
                >
                  View Details
                </Link>
              ) : null
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;