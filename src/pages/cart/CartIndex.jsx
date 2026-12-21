import { useState } from "react";
import { Link } from "react-router-dom";
import Container from "../../components/common/Container";
import BreadCrumb from "../../components/common/BreadCrumb";
import { IoClose } from "react-icons/io5";
import sunglassImg from "../../assets/image/product-2.png";
import Image from "../../components/ui/image";
import PrimaryButton from "../../components/ui/PrimaryButton";

const initialData = [
  {
    id: 1,
    name: "Product name",
    price: 44.0,
    image: sunglassImg,
    quantity: 1,
  },
];

const CartIndex = () => {
  const [cartItems, setCartItems] = useState(initialData);
  const [size, setSize] = useState("");

  const handleQty = (id, change) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + change) }
          : item
      )
    );
  };

  const handleRemove = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <section className="py-31">
      <Container>
        <BreadCrumb label="Cart" rootLabel="Home" rootUrl="/" />

        <div className="mt-34 border border-gray2">
          <div className="bg-footerbg px-5 py-8 grid grid-cols-4">
            <span className="text-base font-bold text-black1">Product</span>
            <span className="text-base font-bold text-black1">Price</span>
            <span className="text-base font-bold text-black1">Quantity</span>
            <span className="text-base font-bold text-black1">Total</span>
          </div>

          <div>
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="px-5 py-7.5 grid grid-cols-4 items-center border-b border-gray2"
              >
                <div className="flex gap-5 items-center">
                  <button
                    type="button"
                    onClick={() => handleRemove(item.id)}
                    className="cursor-pointer text-black1"
                  >
                    <IoClose className="text-xl" />
                  </button>
                  <div className="w-25 aspect-square bg-footerbg overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h5 className="font-bold text-black1 text-base">
                    {item.name}
                  </h5>
                </div>

                <div className="text-xl text-black1 font-bold">
                  ${item.price.toFixed(2)}
                </div>

                <div>
                  <div className="border border-gray2 text-gray1 inline-flex h-9 justify-between items-center px-5 gap-10">
                    <button
                      type="button"
                      onClick={() => handleQty(item.id, -1)}
                      className="cursor-pointer"
                    >
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => handleQty(item.id, 1)}
                      className="cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="text-xl text-black1 font-bold">
                  ${(item.quantity * item.price).toFixed(2)}
                </div>
              </div>
            ))}
          </div>

          <div className="p-5 flex justify-between items-center">
            <div className="flex gap-6 items-center">
              <select
                value={size}
                onChange={(e) => setSize(e.target.value)}
                className="border border-gray2 py-2.5 px-4 w-64 text-sm text-gray1 outline-0 bg-white"
              >
                <option value="">SIZE</option>
                <option value="S">S</option>
                <option value="M">M</option>
                <option value="L">L</option>
                <option value="XL">XL</option>
              </select>
              <button
                type="button"
                className="cursor-pointer text-sm font-bold text-black1"
              >
                Apply coupon
              </button>
            </div>
            <button
              type="button"
              className="cursor-pointer text-sm font-bold text-black1"
            >
              Update cart
            </button>
          </div>
        </div>

        <div className="w-161.5 mt-13.5 ml-auto">
          <span className="text-xl font-bold text-black1 block text-right">
            Cart totals
          </span>
          <div className="mt-6 mb-8">
            <table className="border border-gray2 w-full border-collapse">
              <tbody>
                <tr className="border-b border-gray2 h-13.5">
                  <td className="w-1/2 border-r border-gray2 px-5 font-bold text-black1">
                    Subtotal
                  </td>
                  <td className="w-1/2 px-5 text-gray1">
                    {subtotal.toFixed(2)} $
                  </td>
                </tr>
                <tr className="h-13.5">
                  <td className="w-1/2 border-r border-gray2 px-5 font-bold text-black1">
                    Total
                  </td>
                  <td className="w-1/2 px-5 text-black1">
                    {subtotal.toFixed(2)} $
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="flex justify-end">
            <Link to="/checkout">
              <PrimaryButton text="Proceed to Checkout" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default CartIndex;
