import Container from "../../components/common/Container";
import BreadCrumb from "../../components/common/BreadCrumb";
import SectionHeading from "../../components/common/SectionHeading";
import Input from "../../components/ui/Input";
import PrimaryButton from "../../components/ui/PrimaryButton";

const ContactIndex = () => {
  return (
    <section className="pt-31 pb-35">
      <Container>
        <BreadCrumb label="Contacts" rootUrl="/" rootLabel="home" />
        <form className="mt-31.75 max-w-195.5">
          <SectionHeading text="Fill up a Form" />
          <div className="flex flex-col mt-10.5">
            <label className="text-base font-bold">
              Name
            </label>
            <Input
              className="border-b border-line py-4 outline-0"
              placeholder="Your name here"
              name="name"
              type="text"
            />
          </div>
          <div className="flex flex-col mt-6">
            <label className="text-base font-bold">
              Email
            </label>
            <Input
              className="border-b border-line py-4 outline-0"
              placeholder="Your email here"
              name="email"
              type="email"
            />
          </div>
          <div className="flex flex-col mt-6">
            <label className="text-base font-bold">
              Message
            </label>
            <textarea
              name="message"
              className="border-b border-line pb-16.5 pt-2.5 outline-0 resize-none"
              placeholder="Your message here"
            />
          </div>
          <PrimaryButton type="submit" text="Post" className="mt-7.5" />
        </form>
        <div className="mt-35">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d58377.87657621304!2d90.32804822167972!3d23.867720199999994!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c59430b6f927%3A0xee94d100e3d13174!2sAzampur%20Bus%20Stand%2C%20Uttara%2C%20Dhaka!5e0!3m2!1sen!2sbd!4v1796112841511!5m2!1sen!2sbd"
            className="w-full h-112.5 border-0"
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          ></iframe>
        </div>
      </Container>
    </section>
  );
};

export default ContactIndex;
