import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';

// Swiper stillari
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import './testimonials.css';

const Testimonials = () => {
  const testimonialsData = [
    {
      id: 1,
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Justo, amet lectus quam viverra mus lobortis fermentum amet, eu. Pulvinar eu sed purus facilisi.",
      author: "Eleanor Pena",
      pos: "Position, Course",
      img: "/author.png"
    },
    {
      id: 2,
      text: "Viverra mus lobortis fermentum amet, eu. Pulvinar eu sed purus facilisi. Vitae id turpis tempus ornare turpis quis non. Congue tortor in euismod vulputate.",
      author: "Guy Hawkins",
      pos: "Python Developer",
      img: "/t4.png"
    }
  ];

  return (
    <section className="testimonials-section section-padding">
      <div className="container">
        <div className="text-center">
          <span className="subtitle">Testimonials</span>
          <h2 className="title">What our students say</h2>
        </div>

        <div className="testimonials-wrapper">
          <Swiper
            modules={[Navigation, Pagination]}
            spaceBetween={30}
            slidesPerView={1}
            navigation={{
              nextEl: '.slider-next',
              prevEl: '.slider-prev',
            }}
            pagination={{ clickable: true }}
            className="mySwiper"
          >
            {testimonialsData.map((item) => (
              <SwiperSlide key={item.id}>
                <div className="testimonial-card">
                  <div className="quote-icon">“</div>
                  <p className="testimonial-text">{item.text}</p>
                  <div className="testimonial-author">
                    <img src={item.img} alt={item.author} className="author-img" />
                    <div className="author-info">
                      <h4>{item.author}</h4>
                      <span>{item.pos}</span>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Figma dizayndagi tugmalar */}
          <button className="slider-arrow slider-prev">←</button>
          <button className="slider-arrow slider-next active">→</button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;