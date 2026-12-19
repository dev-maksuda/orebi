import { Link } from "react-router-dom";
import Container from "../../components/common/Container";
import Image from "../../components/ui/image";
import adImg1 from "../../assets/image/ad-1.png";
import adImg2 from "../../assets/image/ad-2.png";
import adImg3 from "../../assets/image/ad-3.png";

const AdsBanner = () => {
  return (
    <section className="pt-35 pb-32">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* ১ম ছবি (বাম পাশের বড় ব্যানার) */}
          <Link to="/shop/phones-sale" className="block overflow-hidden">
            <Image
              src={adImg1}
              alt="Phones Sale"
              className="w-full h-full object-cover"
            />
          </Link>

          {/* ২য় ও ৩য় ছবি (ডান পাশে ওপর-নিচ সমান উচ্চতায়) */}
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
