import Container from "../../components/common/Container";
import SectionHeading from "../../components/common/SectionHeading";
import ProductCard from "../../components/common/ProductCard";
import { productData } from "../../dummyData/ProductData";

const SpecialOffer = () => {
  return (
    <section className="pt-32 pb-26.5">
      <Container>
        <SectionHeading text="Special Offers" />
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 xl:gap-10">
          {productData.map((item, index) => (
            <ProductCard
              key={item.id ?? index}
              name={item.name}
              price={item.price}
              category={item.category}
              image={item.image}
              isNew={item.isNew}
              discount={item.discount}
            />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default SpecialOffer;
