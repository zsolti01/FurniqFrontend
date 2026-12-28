import { useRef } from "react";
import Hero from "../../components/MainPageComponents/Hero/Hero";
import Categories from "../../components/MainPageComponents/Categories/Categories";
import Products from "../../components/MainPageComponents/Products/Products";
import PromoBanner from "../../components/MainPageComponents/PromoBanner/PromoBanner";
import './MainPage.css'
import TrustBar from "../../components/MainPageComponents/TrustBar/TrustBar";

export default function MainPage() {

  const shopNowBtnRef = useRef(null);

  const scrollToCategories = () => {
    shopNowBtnRef.current?.scrollIntoView({ behavior: 'smooth'});
  }

  return (
    <>
        <Hero onClick={scrollToCategories}/>

        <Categories sectionRef={shopNowBtnRef}/>

        <Products />

        <PromoBanner />

        <TrustBar />
    </>
  )
}
