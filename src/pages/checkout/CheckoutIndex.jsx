import { useState } from "react";
import Container from "../../components/common/Container";
import BreadCrumb from "../../components/common/BreadCrumb";
import SectionHeading from "../../components/common/SectionHeading";
import Input from "../../components/ui/Input";
import PrimaryButton from "../../components/ui/PrimaryButton";

const CheckoutIndex = () => {
  const [showCoupon, setShowCoupon] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("bank1");

  return (
    <section className="pt-31 pb-35">
      <Container>
        <BreadCrumb label="Checkout" rootUrl="/" rootLabel="Home" />

        <div className="mt-31.75">
          <p className="text-base text-gray1">
            Have a coupon?{" "}
            <button
              type="button"
              onClick={() => setShowCoupon(!showCoupon)}
              className="text-black1 font-normal cursor-pointer hover:underline"
            >
              Click here to enter your code
            </button>
          </p>

          {showCoupon && (
            <div className="mt-5 max-w-120 flex items-center gap-4">
              <Input
                type="text"
                placeholder="Coupon code"
                className="border border-line px-4 py-3 outline-0 w-full"
              />
              <PrimaryButton type="button" text="Apply" />
            </div>
          )}
        </div>

        <form className="mt-29.75">
          <SectionHeading text="Billing Details" />
          <div className="max-w-263.75 mt-10.5 flex flex-col gap-6">
            <div className="grid grid-cols-2 gap-10">
              <div className="flex flex-col">
                <label className="text-base font-bold text-black1">
                  First Name *
                </label>
                <Input
                  className="border-b border-line py-4 outline-0"
                  placeholder="First Name"
                  name="firstName"
                  type="text"
                />
              </div>
              <div className="flex flex-col">
                <label className="text-base font-bold text-black1">
                  Last Name *
                </label>
                <Input
                  className="border-b border-line py-4 outline-0"
                  placeholder="Last Name"
                  name="lastName"
                  type="text"
                />
              </div>
            </div>

            <div className="flex flex-col">
              <label className="text-base font-bold text-black1">
                Companye Name (optional)
              </label>
              <Input
                className="border-b border-line py-4 outline-0"
                placeholder="Company Name"
                name="companyName"
                type="text"
              />
            </div>

            <div className="flex flex-col">
              <label className="text-base font-bold text-black1">
                Country *
              </label>
              <select
                name="country"
                className="border-b border-line py-4 outline-0 text-sm text-gray1 bg-transparent"
              >
                <option value="">Please select</option>
                <option value="bangladesh">Bangladesh</option>
                <option value="usa">United States</option>
                <option value="uk">United Kingdom</option>
              </select>
            </div>

            <div className="flex flex-col">
              <label className="text-base font-bold text-black1">
                Street Address *
              </label>
              <Input
                className="border-b border-line py-4 outline-0"
                placeholder="House number and street name"
                name="streetAddress1"
                type="text"
              />
              <Input
                className="border-b border-line py-4 outline-0 mt-2"
                placeholder="Apartment, suite, unit etc. (optional)"
                name="streetAddress2"
                type="text"
              />
            </div>

            <div className="flex flex-col">
              <label className="text-base font-bold text-black1">
                Town/City *
              </label>
              <Input
                className="border-b border-line py-4 outline-0"
                placeholder="Town/City"
                name="city"
                type="text"
              />
            </div>
            <div className="flex flex-col">
              <label className="text-base font-bold text-black1">
                County (optional)
              </label>
              <Input
                className="border-b border-line py-4 outline-0"
                placeholder="County"
                name="county"
                type="text"
              />
            </div>

            <div className="flex flex-col">
              <label className="text-base font-bold text-black1">
                Post Code *
              </label>
              <Input
                className="border-b border-line py-4 outline-0"
                placeholder="Post Code"
                name="postCode"
                type="text"
              />
            </div>

            <div className="flex flex-col">
              <label className="text-base font-bold text-black1">Phone *</label>
              <Input
                className="border-b border-line py-4 outline-0"
                placeholder="Phone"
                name="phone"
                type="tel"
              />
            </div>

            <div className="flex flex-col">
              <label className="text-base font-bold text-black1">
                Email Address *
              </label>
              <Input
                className="border-b border-line py-4 outline-0"
                placeholder="Email"
                name="email"
                type="email"
              />
            </div>
          </div>

          <div className="max-w-263.75 mt-32.25">
            <SectionHeading text="Additional Information" />
            <div className="flex flex-col mt-10.5">
              <label className="text-base font-bold text-black1">
                Other Notes (optional)
              </label>
              <textarea
                name="orderNotes"
                className="border-b border-line pb-16.5 pt-4 outline-0 resize-none text-sm"
                placeholder="Notes about your order, e.g. special notes for delivery."
              />
            </div>
          </div>

          <div className="max-w-161 mt-32.25">
            <SectionHeading text="Your Order" />
            <div className="mt-12 border border-line grid grid-cols-2 text-base">
              <div className="px-5 py-4 font-bold text-black1 border-b border-r border-line">
                Product
              </div>
              <div className="px-5 py-4 font-normal text-gray1 border-b border-line">
                Total
              </div>

              <div className="px-5 py-4 font-bold text-black1 border-b border-r border-line">
                Product name x 1
              </div>
              <div className="px-5 py-4 font-normal text-gray1 border-b border-line">
                389.99 $
              </div>

              <div className="px-5 py-4 font-bold text-black1 border-b border-r border-line">
                Subtotal
              </div>
              <div className="px-5 py-4 font-normal text-black1 border-b border-line">
                389.99 $
              </div>

              <div className="px-5 py-4 font-bold text-black1 border-r border-line">
                Total
              </div>
              <div className="px-5 py-4 font-normal text-black1">
                389.99 $
              </div>
            </div>
          </div>

          <div className="max-w-263.75 mt-15 border border-line p-6.5">
            <div>
              <label className="flex items-center gap-3 cursor-pointer font-bold text-base text-black1">
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === "bank1"}
                  onChange={() => setPaymentMethod("bank1")}
                  className="accent-black1 cursor-pointer"
                />
                <span>Bank</span>
              </label>

              {paymentMethod === "bank1" && (
                <div className="mt-4 bg-[#F7F7F7] p-5 text-sm text-gray1">
                  Pay via Bank; you can pay with your credit card if you don’t
                  have a Bank account.
                </div>
              )}
            </div>

            <div className="mt-6">
              <label className="flex items-center gap-3 cursor-pointer font-bold text-base text-gray1">
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === "bank2"}
                  onChange={() => setPaymentMethod("bank2")}
                  className="accent-black1 cursor-pointer"
                />
                <span className={paymentMethod === "bank2" ? "text-black1" : ""}>
                  Bank 2
                </span>
              </label>

              {paymentMethod === "bank2" && (
                <div className="mt-4 bg-[#F7F7F7] p-5 text-sm text-gray1">
                  Pay via Bank 2; secure online payment gateway.
                </div>
              )}
            </div>

            <p className="mt-6 text-base text-gray1 leading-7">
              Your personal data will be used to process your order, support
              your experience throughout this website, and for other purposes
              described in our{" "}
              <span className="text-black1 font-normal cursor-pointer">
                privacy policy
              </span>
              .
            </p>

            <PrimaryButton
              type="submit"
              text={
                paymentMethod === "bank1"
                  ? "Proceed to Bank"
                  : "Proceed to Bank 2"
              }
              className="mt-6"
            />
          </div>
        </form>
      </Container>
    </section>
  );
};

export default CheckoutIndex;
