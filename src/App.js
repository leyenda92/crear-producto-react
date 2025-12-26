import ProductForm from "./components/ProductForm";
import ProductList from "./components/ProductList";
import { ProductProvider } from "./context/ProductContext";

export default function App() {
  return (
    <ProductProvider>
      <ProductForm />
      <ProductList />
    </ProductProvider>
  );
}