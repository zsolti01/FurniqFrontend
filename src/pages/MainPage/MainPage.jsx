import { useRef } from "react";
import Hero from "../../components/MainPageComponents/Hero/Hero";
import FeaturedCategories from "../../components/MainPageComponents/FeaturedCategories/FeaturedCategories";
import FeaturedProducts from "../../components/MainPageComponents/FeaturedProducts/FeaturedProducts";
import PromoBanner from "../../components/MainPageComponents/PromoBanner/PromoBanner";
import TrustBar from "../../components/MainPageComponents/TrustBar/TrustBar";
import './MainPage.css'

export default function MainPage() {

  const shopNowBtnRef = useRef(null);

  const scrollToCategories = () => {
    shopNowBtnRef.current?.scrollIntoView({ behavior: 'smooth'});
  }

  return (
    <>
        <Hero onClick={scrollToCategories}/>

        <FeaturedCategories sectionRef={shopNowBtnRef}/>

        <FeaturedProducts />

        <PromoBanner />

        <TrustBar />
    </>
  )
}
