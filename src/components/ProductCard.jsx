import { useCart } from '../context/CartContext.jsx';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="flex flex-col rounded-lg bg-white p-4 shadow">
      <img
        src={product.image}
        alt={product.name}
        className="mb-4 h-40 max-w-3/5 object-cover"
      />
      <h2 className="text-xl font-semibold">{product.name}</h2>
      <p className="mb-2 text-sm text-gray-500">{product.description}</p>
      <p className="text-lg font-bold">${product.price.toFixed(2)}</p>
      <button
        onClick={() => addToCart(product)}
        className="mt-3 cursor-pointer rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
      >
        Add To Card
      </button>
    </div>
  );
};

export default ProductCard;
