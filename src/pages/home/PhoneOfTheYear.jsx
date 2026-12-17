import { Link } from "react-router-dom";
import Container from "../../components/common/Container";
import bg from "../../assets/image/phoneoftheyear.jpg";
import Paragraph from "../../components/ui/Paragraph";
import PrimaryButton from "../../components/ui/PrimaryButton";
import SectionHeading from "../../components/common/SectionHeading";

const PhoneOfTheYear = () => {
  return (
    <section>
      <Container>
        <div
          style={{ backgroundImage: `url(${bg})` }}
          className="py-15 grid grid-cols-[633px_auto] gap-12.5"
        >
          <div />
          <div className="max-w-132.75">
            <SectionHeading text="Phone of the year" />
            <Paragraph
              text="Lorem Ipsum is simply dummy text of the printing and typesetting industry orem Ipsum.."
              className="pt-9.5 pb-11"
            />
            <Link to="/shop">
              <PrimaryButton text="Shop Now" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default PhoneOfTheYear;
