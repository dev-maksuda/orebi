import { useState } from "react";
import Container from "../../components/common/Container";
import BreadCrumb from "../../components/common/BreadCrumb";
import SectionHeading from "../../components/common/SectionHeading";
import Input from "../../components/ui/Input";
import PrimaryButton from "../../components/ui/PrimaryButton";
import mapbg from "../../assets/image/Map.jpg";
import Image from "../../components/ui/image";
import { FaPlus, FaMinus } from "react-icons/fa";
import {
  Accordion,
  AccordionItem,
  AccordionItemButton,
  AccordionItemHeading,
  AccordionItemPanel,
} from "react-accessible-accordion";

const data = [
  {
    id: 1,
    title: "Germany Office",
    list: [
      "575 Crescent Ave. Quakertown, PA 18951",
      "+432 533 12 523",
      "info@domain.com",
      "Mon - Fri: 9am - 6pm",
    ],
  },
  {
    id: 2,
    title: "Slovakia Office",
    list: [
      "575 Crescent Ave. Quakertown, PA 18951",
      "+432 533 12 523",
      "info@domain.com",
      "Mon - Fri: 9am - 6pm",
    ],
  },
  {
    id: 3,
    title: "Lithuania Office",
    list: [
      "575 Crescent Ave. Quakertown, PA 18951",
      "+432 533 12 523",
      "info@domain.com",
      "Mon - Fri: 9am - 6pm",
    ],
  },
];

const ContactIndex = () => {
  const [activeItem, setActiveItem] = useState();

  return (
    <section className="pt-31 pb-35">
      <Container>
        <BreadCrumb label="Contacts" rootUrl="/" rootLabel="home" />
        <form className="mt-31.75 max-w-195.5">
          <SectionHeading text="Fill up a Form" />
          <div className="flex flex-col mt-10.5">
            <label className="text-base font-bold">Name</label>
            <Input
              className="border-b border-line py-4 outline-0"
              placeholder="Your name here"
              name="name"
              type="text"
            />
          </div>
          <div className="flex flex-col mt-6">
            <label className="text-base font-bold">Email</label>
            <Input
              className="border-b border-line py-4 outline-0"
              placeholder="Your email here"
              name="email"
              type="email"
            />
          </div>
          <div className="flex flex-col mt-6">
            <label className="text-base font-bold">Message</label>
            <textarea
              name="message"
              className="border-b border-line pb-16.5 pt-2.5 outline-0 resize-none"
              placeholder="Your message here"
            />
          </div>
          <PrimaryButton type="submit" text="Post" className="mt-7.5" />
        </form>
        <div className="h-[572px] w-full mt-35 relative">
          <Image src={mapbg} alt="img" className="w-full h-full object-cover" />
          <div className="w-[450px] bg-white absolute top-1/2 -translate-y-1/2 left-20">
            <Accordion allowZeroExpanded>
              {data.map((item) => (
                <AccordionItem
                  key={item.id}
                  className="border-b border-[#D8D8D8] last:border-b-0"
                >
                  <AccordionItemHeading
                    onClick={() =>
                      setActiveItem(activeItem === item.id ? null : item.id)
                    }
                    className="cursor-pointer px-5 py-7.5"
                  >
                    <AccordionItemButton className="text-base text-black1 font-bold flex justify-between items-center">
                      {item.title}
                      {activeItem == item.id ? <FaMinus /> : <FaPlus />}
                    </AccordionItemButton>
                  </AccordionItemHeading>
                  <AccordionItemPanel className="px-5 pb-7.5">
                    <ul className="grid grid-cols-1 gap-y-2.5">
                      {item?.list.map((listItem, listIndex) => (
                        <li
                          key={listIndex}
                          className="text-base text-[#767676] font-normal"
                        >
                          {listItem}
                        </li>
                      ))}
                    </ul>
                  </AccordionItemPanel>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default ContactIndex;
