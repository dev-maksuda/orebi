import { Link } from "react-router-dom";
import Container from "../../components/common/Container";
import Image from "../../components/ui/image";
import adImg1 from "../../assets/image/Ad_1.jpg";
import adImg2 from "../../assets/image/Ad_2.jpg";
import adImg3 from "../../assets/image/Ad_3.jpg";

const AdsBanner = () => {
  return (
    <section className="pt-35 pb-32">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* 1st image */}
          <Link to="/shop/phones-sale" className="block overflow-hidden">
            <Image
              src={adImg1}
              alt="Phones Sale"
              className="w-full h-full object-cover"
            />
          </Link>

          {/* 2nd & 3rd image */}
          <div className="grid grid-cols-1 grid-rows-2 gap-10">
            <Link to="/shop/electronics-sale" className="block overflow-hidden">
              <Image
                src={adImg2}
                alt="Electronics Sale"
                className="w-full h-full object-cover"
              />
            </Link>

            <Link to="/shop/furniture-offer" className="block overflow-hidden">
              <Image
                src={adImg3}
                alt="Furniture Offer"
                className="w-full h-full object-cover"
              />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default AdsBanner;
