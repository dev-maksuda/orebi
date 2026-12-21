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
