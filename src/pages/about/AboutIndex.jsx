import { Link } from "react-router-dom";
import Container from "../../components/common/Container";
import BreadCrumb from "../../components/common/BreadCrumb";
import Paragraph from "../../components/ui/Paragraph";
import Image from "../../components/ui/image";
import aboutImg1 from "../../assets/image/about-1.png";
import aboutImg2 from "../../assets/image/about-2.png";

const infoData = [
  {
    id: 1,
    title: "Our Vision",
    text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an   printer took a galley of type and scrambled it to make a type specimen book.",
  },
  {
    id: 2,
    title: "Our Story",
    text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic.",
  },
  {
    id: 3,
    title: "Our Brands",
    text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley.",
  },
];

const AboutIndex = () => {
  return (
    <section className="pt-31 pb-35">
      <Container>
        <BreadCrumb label="About" rootUrl="/" rootLabel="Home" />

        {/* Two Product Banner Cards */}
        <div className="mt-34 grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="relative bg-footerbg aspect-square overflow-hidden">
            <Image
              src={aboutImg1}
              alt="Our Brands"
              className="w-full h-full object-cover"
            />
             <Link
              to="/shop"
              className="w-70.25 py-7 bg-black1 text-white text-base font-bold text-center absolute bottom-12.5 left-1/2 -translate-x-1/2 hover:bg-black transition-all duration-300"
            >
              Our Brands
            </Link>
          </div>

          <div className="relative bg-footerbg aspect-square overflow-hidden">
            <Image
              src={aboutImg2}
              alt="Our Stores"
              className="w-full h-full object-cover"
            />
            <Link
              to="/contacts"
              className="w-70.25 py-7 bg-black1 text-white text-base font-bold text-center absolute bottom-11.5 left-1/2 -translate-x-1/2 hover:bg-black transition-all duration-300"
            >
              Our Stores
            </Link>
          </div>
        </div>

        {/* Intro Statement */}
        <h2 className="mt-32 text-[39px] leading-13 text-black1 font-normal">
          Orebi is one of the world’s leading ecommerce brands and is
          internationally recognized for celebrating the essence of classic
          Worldwide cool looking style.
        </h2>

        {/* Three Columns: Our Vision, Our Story, Our Brands */}
        
        <div className="mt-29.5 grid grid-cols-1 md:grid-cols-3 gap-10">
          {infoData.map((item) => (
            <div key={item.id}>
              <h3 className="text-[25px] font-bold text-black1 mb-3">
                {item.title}
              </h3>
              <Paragraph text={item.text} />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default AboutIndex;
