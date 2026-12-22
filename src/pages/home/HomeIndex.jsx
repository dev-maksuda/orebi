import Banner from "./Banner";
import AdsBanner from "./AdsBanner";
import NewArrivals from "./NewArrivals";
import SpecialOffer from "./SpecialOffer";
import PhoneOfTheYear from "./PhoneOfTheYear";

const HomeIndex = () => {
  return (
    <>
      <Banner />
      <AdsBanner />
      <NewArrivals />
      <SpecialOffer sectionTitle="Our Bestsellers" />
      <PhoneOfTheYear />
      <SpecialOffer sectionTitle="Special Offers" />
    </>
  );
};

export default HomeIndex;
