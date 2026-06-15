import ProductList from './components/ProductList.jsx';
import Header from './components/Header.jsx';

const App = () => {
  return (
    <>
      <Header />
      <div className="min-h-screen bg-gray-100 p-6">
        <h1 className="mb-6 text-3xl font-bold">🛒 Products Catalog</h1>
        <ProductList />
      </div>
    </>
  );
};

export default App;
