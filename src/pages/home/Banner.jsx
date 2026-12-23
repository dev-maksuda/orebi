import { useState } from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import { FaTruck, FaUndo } from "react-icons/fa";
import Container from "../../components/common/Container";
import bannerImg from "../../assets/image/banner.png";

const slides = [
  {
    id: 1,
    num: "01",
    title: "Final Offer",
    prefix: "Up to",
    discount: "50%",
    suffix: "sale for all furniture items!",
    image: bannerImg,
  },
  {
    id: 2,
    num: "02",
    title: "Final Offer",
    prefix: "Up to",
    discount: "50%",
    suffix: "sale for all furniture items!",
    image: bannerImg,
  },
  {
    id: 3,
    num: "03",
    title: "Final Offer",
    prefix: "Up to",
    discount: "50%",
    suffix: "sale for all furniture items!",
    image: bannerImg,
  },
];

const Banner = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="overflow-hidden">
      <Swiper
        modules={[Autoplay]}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        loop={true}
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div
              style={{ backgroundImage: `url(${slide.image})` }}
              className="bg-cover bg-center bg-no-repeat min-h-145 flex items-center"
            >
              <Container className="w-full">
                <div className="flex items-center gap-10 lg:gap-16 py-16">
                  {/* 01 Vertical Line Indicator */}
                  <div className="hidden sm:flex items-start gap-2.5">
                    <span className="text-[10px] font-normal text-black1 pt-2">
                      {slides[activeIndex]?.num || "01"}
                    </span>
                    <div className="w-0.5 h-30 bg-white relative overflow-hidden">
                      <span
                        style={{ top: `${activeIndex * 33.33}%` }}
                        className="w-full h-1/3 bg-black1 absolute left-0 transition-all duration-300"
                      />
                    </div>
                  </div>

                  {/* Text & Button */}
                  <div>
                    <h1 className="text-4xl sm:text-[49px] font-bold text-black1 leading-tight">
                      {slide.title}
                    </h1>
                    <p className="mt-6 mb-12 text-base text-gray1 flex items-center gap-2 flex-wrap">
                      <span>{slide.prefix}</span>
                      <span className="text-3xl sm:text-[40px] font-bold text-black1">
                        {slide.discount}
                      </span>
                      <span>{slide.suffix}</span>
                    </p>
                    <Link
                      to="/shop"
                      className="inline-block bg-black1 text-white text-sm font-bold px-14 py-4 border border-black1 hover:bg-white hover:text-black1 transition-all duration-300"
                    >
                      Shop Now
                    </Link>
                  </div>
                </div>
              </Container>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Bottom 3 Info Strip */}
      <div className="border-b border-[#F0F0F0] bg-white py-6">
        <Container>
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-4">
              <span className="text-xl font-bold text-black1">2</span>
              <span className="text-base text-gray1">Two years warranty</span>
            </div>

            <div className="flex items-center gap-4">
              <FaTruck className="text-lg text-black1" />
              <span className="text-base text-gray1">Free shipping</span>
            </div>

            <div className="flex items-center gap-4">
              <FaUndo className="text-base text-black1" />
              <span className="text-base text-gray1">
                Return policy in 30 days
              </span>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
};

export default Banner;
