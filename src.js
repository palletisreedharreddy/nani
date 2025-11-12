import React, { useRef, useState, useEffect, useCallback } from 'react';

const SectorCarousel = ({ showContent }) => {
  const trackRef = useRef(null);
  const items = [
    { src: "image1.jpg", alt: "Urban construction", title: "Urban Area Infrastructure", desc: "Roads, flyovers, and traffic systems.", section: "urban" },
    { src: "image2.jpg", alt: "Water Dam", title: "Water Projects", desc: "Dams, reservoirs, and pipelines.", section: "water" },
    { src: "image6.jpg", alt: "Transportation", title: "Transportation Systems", desc: "Road networks, bridges, and public transit.", section: "transportation" },
    { src: "image7.jpg", alt: "Hospital construction", title: "Hospitals & Schools", desc: "State-of-the-art facilities and maintenance.", section: "hospitals" },
    { src: "image14.jpg", alt: "Earth Moving Equipment", title: "Earth Work", desc: "Excavation, grading, and site preparation.", section: "earth work" },
    { src: "image10.jpg", alt: "Railway tracks", title: "View Railway Systems", desc: "Safety and efficiency built into every track system.", link: "railway.html" }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollInterval = 4000;
  const totalItems = items.length;

  const getItemWidth = useCallback(() => {
    if (trackRef.current && trackRef.current.children.length > 0) {
      const firstItem = trackRef.current.children[0];
      const style = window.getComputedStyle(firstItem);
      // Item offsetWidth + margin-right
      return firstItem.offsetWidth + parseFloat(style.marginRight || 0);
    }
    return 0;
  }, []);

  const moveTrack = useCallback((isInstant = false) => {
    if (trackRef.current) {
      const width = getItemWidth();
      const offset = currentIndex * width;
      trackRef.current.style.transition = isInstant ? 'none' : 'transform 0.5s ease-in-out';
      trackRef.current.style.transform = `translateX(-${offset}px)`;
    }
  }, [currentIndex, getItemWidth]);

  // Handle auto-scrolling
  useEffect(() => {
    let timer = setInterval(() => {
      setCurrentIndex(prevIndex => {
        const nextIndex = prevIndex + 1;
        if (nextIndex >= totalItems) {
          // Reset to 0 instantly, mimicking the original logic
          moveTrack(true);
          return 0;
        }
        return nextIndex;
      });
    }, scrollInterval);

    return () => clearInterval(timer);
  }, [totalItems, moveTrack]);

  // Handle track movement after index change
  useEffect(() => {
    moveTrack();
  }, [currentIndex, moveTrack]);

  // Handle window resize to keep current slide in view
  useEffect(() => {
    const handleResize = () => moveTrack();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [moveTrack]);

  const manualMove = (direction) => {
    let newIndex;
    if (direction === 'next') {
      newIndex = (currentIndex + 1) % totalItems;
    } else if (direction === 'prev') {
      newIndex = (currentIndex - 1 + totalItems) % totalItems;
    }
    setCurrentIndex(newIndex);
  };
  
  const handleItemClick = (e, item) => {
    if (item.link) {
      // Mimic the original a href behavior
      return; 
    } else {
      e.preventDefault();
      showContent(item.section);
    }
  };

  return (
    <>
      <div className="scrolling-wrapper">
        <button className="arrow-btn prev-btn" onClick={() => manualMove('prev')}>❮</button>
        <button className="arrow-btn next-btn" onClick={() => manualMove('next')}>❯</button>
        <div className="scrolling-track" ref={trackRef}>
          {items.map((item, index) => (
            <a 
              key={index}
              href={item.link || '#'} 
              className="carousel-item" 
              onClick={(e) => handleItemClick(e, item)}
              target={item.link ? "_blank" : "_self"}
              rel={item.link ? "noopener noreferrer" : undefined}
            >
              <img src={item.src} alt={item.alt} />
              <div className="image-overlay">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                <span className={item.section === 'urban' ? 'urban-h2' : 'view-link'}>{item.link ? 'Open Page →' : 'Explore →'}</span>
              </div>
            </a>
          ))}
        </div>
      </div>
      <div className="contact-section" id="contactSection">
        <h3 style={{ textAlign: 'center', color: 'gray' }}>Click a carousel image to view detailed information.</h3>
      </div>
    </>
  );
};

export default SectorCarousel;