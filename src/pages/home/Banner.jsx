import { useState } from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import Container from "../../components/common/Container";
import Image from "../../components/ui/image";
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
    <section className="bg-[#F5F7F9] overflow-hidden">
      <Swiper
        modules={[Autoplay]}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        loop={true}
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <Container>
              <div className="min-h-149 grid grid-cols-1 lg:grid-cols-2 items-center py-14 lg:py-0 relative">
                {/* Left Content + Vertical Indicator */}
                <div className="flex items-center gap-10 lg:gap-16">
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

                {/* Right Headphone Image */}
                <div className="flex justify-center lg:justify-end">
                  <Image
                    src={slide.image}
                    alt={slide.title}
                    className="max-h-135 object-contain"
                  />
                </div>
              </div>
            </Container>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Banner;
