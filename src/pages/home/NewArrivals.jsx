import Container from "../../components/common/Container";
import ProductCard from "../../components/common/ProductCard";
import SectionHeading from "../../components/common/SectionHeading";
import { productData } from "../../dummyData/ProductData";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";

const NewArrivals = ({ sectionTitle = "New Arrivals" }) => {
  return (
    <section>
      <Container>
        <SectionHeading text={sectionTitle} />

        <div className="mt-12 relative">
          <button
            type="button"
            className="prev absolute left-0 top-46.25 -translate-y-1/2 z-20 size-16 rounded-full bg-black/80 flex items-center justify-center text-white cursor-pointer hover:bg-black/50 transition-all duration-300"
          >
            prev
          </button>
          <button
            type="button"
            className="next absolute right-0 top-46.25 -translate-y-1/2 z-20 size-16 rounded-full bg-black/80 flex items-center justify-center text-white cursor-pointer hover:bg-black/50 transition-all duration-300"
          >
            next
          </button>
          <Swiper
            slidesPerView={4}
            spaceBetween={30}
            pagination={{
              clickable: true,
            }}
            loop={true}
            navigation={{
              nextEl: ".next",
              prevEl: ".prev",
            }}
            modules={[Navigation]}
            className="mySwiper"
          >
            {[...productData, ...productData].map((item, index) => (
              <SwiperSlide key={`${item.id ?? index}-${index}`}>
                <ProductCard
                  name={item.name}
                  slug={item.slug}
                  price={item.price}
                  category={item.category}
                  image={item.image}
                  isNew={item.isNew}
                  discount={item.discount}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </Container>
    </section>
  );
};

export default NewArrivals;
