import { useState } from "react";
import { FaPlus, FaMinus, FaThLarge, FaList } from "react-icons/fa";
import Container from "../../components/common/Container";
import BreadCrumb from "../../components/common/BreadCrumb";
import ProductCard from "../../components/common/ProductCard";
import { productData } from "../../dummyData/ProductData";

const categories = [
  { id: 1, name: "Category 1", hasSub: true },
  { id: 2, name: "Category 2", hasSub: false },
  { id: 3, name: "Category 3", hasSub: true },
  { id: 4, name: "Category 4", hasSub: false },
  { id: 5, name: "Category 5", hasSub: false },
];

const colors = [
  { id: 1, name: "Color 1", hex: "#000000" },
  { id: 2, name: "Color 2", hex: "#FF8686" },
  { id: 3, name: "Color 3", hex: "#7ED321" },
  { id: 4, name: "Color 4", hex: "#B6B6B6" },
  { id: 5, name: "Color 5", hex: "#15CBA5" },
];

const brands = ["Brand 1", "Brand 2", "Brand 3", "Brand 4", "Brand 5"];

const prices = [
  "$0.00 - $9.99",
  "$10.00 - $19.99",
  "$20.00 - $29.99",
  "$30.00 - $39.99",
  "$40.00 - $69.99",
];

const ShopIndex = () => {
  const [view, setView] = useState("grid");
  const [sortBy, setSortBy] = useState("Featured");
  const [showCount, setShowCount] = useState(12);
  const [currentPage, setCurrentPage] = useState(1);
  const [openColor, setOpenColor] = useState(true);
  const [openBrand, setOpenBrand] = useState(true);
  const [openCat, setOpenCat] = useState(null);

  const items = Array.from({ length: Number(showCount) }, (_, i) => {
    const base = productData[i % productData.length];
    return { ...base, uid: `${base?.id ?? i}-${i}` };
  });

  return (
    <section className="pt-31 pb-35">
      <Container>
        <BreadCrumb label="Products" rootUrl="/" rootLabel="Home" />

        <div className="mt-32 grid grid-cols-1 lg:grid-cols-[370px_auto] gap-10">
          <aside className="flex flex-col gap-13">
            <div>
              <h3 className="text-xl font-bold text-black1 mb-8.75">
                Shop by Category
              </h3>
              <ul>
                {categories.map((cat) => (
                  <li key={cat.id} className="border-b border-gray2 py-5">
                    <button
                      type="button"
                      onClick={() =>
                        cat.hasSub &&
                        setOpenCat(openCat === cat.id ? null : cat.id)
                      }
                      className="w-full flex items-center justify-between text-base text-gray1 hover:text-black1 cursor-pointer"
                    >
                      <span>{cat.name}</span>
                      {cat.hasSub &&
                        (openCat === cat.id ? (
                          <FaMinus className="text-xs" />
                        ) : (
                          <FaPlus className="text-xs" />
                        ))}
                    </button>
                    {cat.hasSub && openCat === cat.id && (
                      <div className="mt-3 pl-4 flex flex-col gap-2 text-sm text-gray1">
                        <span>Sub Category 1</span>
                        <span>Sub Category 2</span>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <button
                type="button"
                onClick={() => setOpenColor(!openColor)}
                className="w-full flex items-center justify-between text-xl font-bold text-black1 mb-8.75 cursor-pointer"
              >
                <span>Shop by Color</span>
                {openColor ? (
                  <FaMinus className="text-xs" />
                ) : (
                  <FaPlus className="text-xs" />
                )}
              </button>
              {openColor && (
                <ul>
                  {colors.map((c) => (
                    <li
                      key={c.id}
                      className="border-b border-gray2 py-5 flex items-center gap-2.5 text-base text-gray1 hover:text-black1 cursor-pointer"
                    >
                      <span
                        style={{ backgroundColor: c.hex }}
                        className="size-2.75 rounded-full inline-block"
                      />
                      <span>{c.name}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div>
              <button
                type="button"
                onClick={() => setOpenBrand(!openBrand)}
                className="w-full flex items-center justify-between text-xl font-bold text-black1 mb-8.75 cursor-pointer"
              >
                <span>Shop by Brand</span>
                {openBrand ? (
                  <FaMinus className="text-xs" />
                ) : (
                  <FaPlus className="text-xs" />
                )}
              </button>
              {openBrand && (
                <ul>
                  {brands.map((brand) => (
                    <li
                      key={brand}
                      className="border-b border-gray2 py-5 text-base text-gray1 hover:text-black1 cursor-pointer"
                    >
                      {brand}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div>
              <h3 className="text-xl font-bold text-black1 mb-8.75">
                Shop by Price
              </h3>
              <ul>
                {prices.map((range) => (
                  <li
                    key={range}
                    className="border-b border-gray2 py-5 text-base text-gray1 hover:text-black1 cursor-pointer"
                  >
                    {range}
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          <div>
            <div className="flex flex-wrap items-center justify-between gap-4 mb-15">
              <div className="flex items-center gap-5">
                <button
                  type="button"
                  onClick={() => setView("grid")}
                  className={`size-9 flex items-center justify-center border cursor-pointer ${
                    view === "grid"
                      ? "bg-black1 text-white border-black1"
                      : "bg-white text-gray1 border-gray2"
                  }`}
                >
                  <FaThLarge className="text-sm" />
                </button>
                <button
                  type="button"
                  onClick={() => setView("list")}
                  className={`size-9 flex items-center justify-center border cursor-pointer ${
                    view === "list"
                      ? "bg-black1 text-white border-black1"
                      : "bg-white text-gray1 border-gray2"
                  }`}
                >
                  <FaList className="text-sm" />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-10">
                <div className="flex items-center gap-3.5 text-base text-gray1">
                  <span>Sort by:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-60 h-9 px-5 border border-gray2 text-base text-gray1 outline-0 bg-white"
                  >
                    <option value="Featured">Featured</option>
                    <option value="PriceLow">Price: Low to High</option>
                    <option value="PriceHigh">Price: High to Low</option>
                  </select>
                </div>

                <div className="flex items-center gap-3.5 text-base text-gray1">
                  <span>Show:</span>
                  <select
                    value={showCount}
                    onChange={(e) => setShowCount(Number(e.target.value))}
                    className="w-34.75 h-9 px-5 border border-gray2 text-base text-gray1 outline-0 bg-white"
                  >
                    <option value={12}>12</option>
                    <option value={24}>24</option>
                    <option value={36}>36</option>
                  </select>
                </div>
              </div>
            </div>

            <div
              className={
                view === "grid"
                  ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12.5"
                  : "grid grid-cols-1 gap-8"
              }
            >
              {items.map((item) => (
                <ProductCard
                  key={item.uid}
                  name={item.name}
                  slug={item.slug}
                  price={item.price}
                  category={item.category}
                  image={item.image}
                  isNew={item.isNew}
                  discount={item.discount}
                />
              ))}
            </div>

            <div className="mt-12.5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3.75">
                {[1, 2, 3, 4].map((page) => (
                  <button
                    key={page}
                    type="button"
                    onClick={() => setCurrentPage(page)}
                    className={`size-9 border text-sm cursor-pointer ${
                      currentPage === page
                        ? "bg-black1 text-white border-black1"
                        : "bg-white text-gray1 border-gray2 hover:text-black1"
                    }`}
                  >
                    {page}
                  </button>
                ))}
                <span className="text-sm text-gray1 px-1">...</span>
                <button
                  type="button"
                  onClick={() => setCurrentPage(10)}
                  className={`size-9 border text-sm cursor-pointer ${
                    currentPage === 10
                      ? "bg-black1 text-white border-black1"
                      : "bg-white text-gray1 border-gray2 hover:text-black1"
                  }`}
                >
                  10
                </button>
              </div>

              <span className="text-sm text-gray1">
                Products from 1 to 12 of 80
              </span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default ShopIndex;
