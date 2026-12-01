import { useRef } from "react";
import Navbar from "../../components/Navbar/Navbar";
import Hero from "../../components/MainPageComponents/Hero/Hero";
import Categories from "../../components/MainPageComponents/Categories/Categories";
import Products from "../../components/MainPageComponents/Products/Products";

export default function MainPage() {

  const shopNowBtnRef = useRef(null);

  const scrollToCategories = () => {
    shopNowBtnRef.current?.scrollIntoView({ behavior: 'smooth'});
  }

  return (
    <div className="mainPage">
        <Navbar />

        <div className="hero">
          <Hero onClick={scrollToCategories}/>
        </div>

        <div className="categories">
          <Categories sectionRef={shopNowBtnRef}/>
        </div>

        <div className="products">
          <Products />
        </div>
    </div>
  )
}
