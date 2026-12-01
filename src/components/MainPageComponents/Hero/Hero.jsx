import { useState, useEffect} from "react";
import './Hero.css'

const images = [
    "https://roomellow.com/blog/christmas-living-room-decor-ideas.png",
    "https://www.cuindependent.com/wp-content/uploads/2025/12/christmas-decoration-1.png",
    "https://fabfinds.co.uk/cdn/shop/articles/cosy_christmas_with_fabfinds_hero_image_2.png?v=1792664759&width=1672",
];

export default function Hero({onClick}) {

    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
      const timer = setInterval(() => {
        setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
      }, 4000);
    
      return () => clearInterval(timer);
    }, []);
    
  return (
    <section className='hero'>
        <div className='hero-content'>

            <div className='hero-left'>
                <h1>Your dream home starts here</h1>
                <p>Discover furniture that brings comfort and style into every corner of your home</p>
                <button onClick={onClick} className='hero-button'>Shop now <span>&#8594;</span></button>
            </div>

            <div className="hero-right">
                {images.map((src, index) => (
                    <img key={src} src={src} alt={`Christmas Living Room ${index + 1}`} className={`hero-image ${index === currentIndex ? "active" : ""}`} />
                ))}
            </div>

        </div>
    </section>
  )
}
