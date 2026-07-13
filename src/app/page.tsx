import Categories from "./components/Categories";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import ProductList from "./components/ProductList";

export default function Home() {
  return (
    <div>
        <Hero/>
        <ProductList></ProductList>
        <Categories/>
        <Footer/>
    </div>
  );
}
