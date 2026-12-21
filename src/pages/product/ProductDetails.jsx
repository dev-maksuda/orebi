import { useState } from "react";
import { useParams } from "react-router-dom";
import { FaStar, FaPlus, FaMinus } from "react-icons/fa";
import Container from "../../components/common/Container";
import BreadCrumb from "../../components/common/BreadCrumb";
import Image from "../../components/ui/image";
import Input from "../../components/ui/Input";
import PrimaryButton from "../../components/ui/PrimaryButton";
import img1 from "../../assets/image/product-1.png";
import img2 from "../../assets/image/product-2.png";
import img3 from "../../assets/image/product-3.png";
import img4 from "../../assets/image/product-4.png";

const colors = [
  { id: 1, hex: "#979797" },
  { id: 2, hex: "#FF8686" },
  { id: 3, hex: "#7ED321" },
  { id: 4, hex: "#B6B6B6" },
  { id: 5, hex: "#15CBA5" },
];

const ProductDetails = () => {
  const { slug } = useParams();
  const [selectedColor, setSelectedColor] = useState(colors[1].id);
  const [size, setSize] = useState("S");
  const [quantity, setQuantity] = useState(1);
  const [openAccordion, setOpenAccordion] = useState(null);
  const [activeTab, setActiveTab] = useState("reviews");

  const gallery = [img1, img2, img3, img4];

  return (
    <section className="pt-31 pb-35">
      <Container>
        <BreadCrumb label="Products" rootUrl="/" rootLabel="Home" />

        <div className="mt-32 grid grid-cols-1 md:grid-cols-2 gap-10">
          {gallery.map((src, index) => (
            <div
              key={index}
              className="bg-footerbg aspect-square overflow-hidden flex items-center justify-center"
            >
              <Image
                src={src}
                alt={`${slug || "Product"} ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>

        <div className="mt-12 max-w-195">
          <h2 className="text-[39px] font-bold text-black1">Product</h2>

          <div className="mt-4 flex items-center gap-6">
            <div className="flex items-center gap-1 text-[#FFD881] text-xs">
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
            </div>
            <span className="text-sm text-gray1">1 Review</span>
          </div>

          <div className="mt-5 pb-6 border-b border-gray2 flex items-center gap-5.5">
            <span className="text-base text-gray1 line-through">$88.00</span>
            <span className="text-xl font-bold text-black1">$44.00</span>
          </div>

          <div className="mt-7.5 flex items-center gap-13">
            <span className="text-base font-bold text-black1 uppercase w-24">
              COLOR:
            </span>
            <div className="flex items-center gap-3.5">
              {colors.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setSelectedColor(c.id)}
                  style={{ backgroundColor: c.hex }}
                  className={`rounded-full cursor-pointer transition-all duration-200 ${
                    selectedColor === c.id ? "size-7" : "size-5 opacity-40"
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="mt-7.5 flex items-center gap-13">
            <span className="text-base font-bold text-black1 uppercase w-24">
              SIZE:
            </span>
            <select
              value={size}
              onChange={(e) => setSize(e.target.value)}
              className="w-34.75 h-9 px-4 border border-gray2 text-base text-gray1 outline-0 bg-white"
            >
              <option value="S">S</option>
              <option value="M">M</option>
              <option value="L">L</option>
              <option value="XL">XL</option>
            </select>
          </div>

          <div className="mt-7.5 pb-7.5 border-b border-gray2 flex items-center gap-13">
            <span className="text-base font-bold text-black1 uppercase w-24">
              QUANTITY:
            </span>
            <div className="w-34.75 h-9 px-4 border border-gray2 text-gray1 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="cursor-pointer"
              >
                -
              </button>
              <span>{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                className="cursor-pointer"
              >
                +
              </button>
            </div>
          </div>
          <div className="py-5 border-b border-gray2 flex items-center gap-7">
            <span className="text-base font-bold text-black1 uppercase">
              STATUS:
            </span>
            <span className="text-base text-gray1">In stock</span>
          </div>

          <div className="py-7.5 border-b border-gray2 flex flex-wrap items-center gap-5">
            <button
              type="button"
              className="w-50 h-12.5 border border-black1 bg-white text-black1 text-sm font-bold cursor-pointer hover:bg-black1 hover:text-white transition-all duration-300"
            >
              Add to Wish List
            </button>
            <button
              type="button"
              className="w-50 h-12.5 border border-black1 bg-black1 text-white text-sm font-bold cursor-pointer hover:bg-white hover:text-black1 transition-all duration-300"
            >
              Add to Cart
            </button>
          </div>

          <div className="border-b border-gray2">
            <button
              type="button"
              onClick={() =>
                setOpenAccordion(openAccordion === "features" ? null : "features")
              }
              className="w-full py-6 flex items-center justify-between text-base font-bold text-black1 uppercase cursor-pointer"
            >
              <span>FEATURES &amp; DETAILS</span>
              {openAccordion === "features" ? (
                <FaMinus className="text-xs" />
              ) : (
                <FaPlus className="text-xs" />
              )}
            </button>
            {openAccordion === "features" && (
              <p className="pb-6 text-base text-gray1 leading-7.5">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
            )}
          </div>

          <div className="border-b border-gray2">
            <button
              type="button"
              onClick={() =>
                setOpenAccordion(openAccordion === "shipping" ? null : "shipping")
              }
              className="w-full py-6 flex items-center justify-between text-base font-bold text-black1 uppercase cursor-pointer"
            >
              <span>SHIPPING &amp; RETURNS</span>
              {openAccordion === "shipping" ? (
                <FaMinus className="text-xs" />
              ) : (
                <FaPlus className="text-xs" />
              )}
            </button>
            {openAccordion === "shipping" && (
              <p className="pb-6 text-base text-gray1 leading-7.5">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
            )}
          </div>

          <p className="mt-5 text-base text-gray1 leading-7.5">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
        </div>

        <div className="mt-30.75">
          <div className="flex items-center gap-15.5">
            <button
              type="button"
              onClick={() => setActiveTab("description")}
              className={`text-xl cursor-pointer ${
                activeTab === "description"
                  ? "font-bold text-black1"
                  : "font-normal text-gray1"
              }`}
            >
              Description
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("reviews")}
              className={`text-xl cursor-pointer ${
                activeTab === "reviews"
                  ? "font-bold text-black1"
                  : "font-normal text-gray1"
              }`}
            >
              Reviews (1)
            </button>
          </div>

          {activeTab === "description" ? (
            <p className="mt-10.5 pt-6 border-t border-gray2 text-base text-gray1 leading-7.5 max-w-263.75">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry.
            </p>
          ) : (
            <div className="mt-10.5">
              <p className="pb-4 border-b border-gray2 text-sm text-gray1">
                1 review for Product
              </p>

              <div className="py-6 border-b border-gray2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-9.25">
                    <span className="text-base text-black1">John Ford</span>
                    <div className="flex items-center gap-1 text-[#FFD881] text-xs">
                      <FaStar />
                      <FaStar />
                      <FaStar />
                      <FaStar />
                      <FaStar />
                    </div>
                  </div>
                  <span className="text-base text-gray1">6 months ago</span>
                </div>

                <p className="mt-3.5 text-base text-gray1 leading-7.5">
                  Lorem Ipsum is simply dummy text of the printing and
                  typesetting industry.
                </p>
              </div>
            </div>
          )}

          <form className="mt-13.25 max-w-195">
            <h3 className="text-xl font-bold text-black1">Add a Review</h3>

            <div className="flex flex-col mt-10.5">
              <label className="text-base font-bold text-black1">Name</label>
              <Input
                type="text"
                name="name"
                placeholder="Your name here"
                className="border-b border-line py-4 outline-0"
              />
            </div>

            <div className="flex flex-col mt-6">
              <label className="text-base font-bold text-black1">Email</label>
              <Input
                type="email"
                name="email"
                placeholder="Your email here"
                className="border-b border-line py-4 outline-0"
              />
            </div>

            <div className="flex flex-col mt-6">
              <label className="text-base font-bold text-black1">Review</label>
              <textarea
                name="review"
                placeholder="Your review here"
                className="border-b border-line pb-16.5 pt-4 outline-0 resize-none text-sm"
              />
            </div>

            <PrimaryButton type="submit" text="Post" className="mt-7.5" />
          </form>
        </div>
      </Container>
    </section>
  );
};

export default ProductDetails;
