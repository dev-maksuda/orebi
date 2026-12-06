import Container from "../../components/common/Container";
import BreadCrumb from "../../components/common/BreadCrumb";
import Paragraph from "../../components/ui/Paragraph";
import { Line } from "../../components/common/Line";
import SectionHeading from "../../components/common/SectionHeading";
import Input from "../../components/ui/Input";
import PrimaryButton from "../../components/ui/PrimaryButton";

const SignUpIndex = () => {
  return (
    <section className="pt-31 pb-35">
      <Container>
        <BreadCrumb label="Sign up" rootUrl="/" rootLabel="Home" />
        <Paragraph
          className="mt-31.75 max-w-161"
          text="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the."
        />
        <Line className="mt-15.5 mb-14.25" />

        <form>
          {/* Your Personal Details */}
          <SectionHeading text="Your Personal Details" />
          <div className="max-w-263.75 mt-10.5 grid grid-cols-2 gap-x-10 gap-y-6">
            <div className="flex flex-col">
              <label className="text-base font-bold text-black1">First Name</label>
              <Input
                className="border-b border-line py-4 outline-0"
                placeholder="First Name"
                name="firstName"
                type="text"
              />
            </div>
            <div className="flex flex-col">
              <label className="text-base font-bold text-black1">Last Name</label>
              <Input
                className="border-b border-line py-4 outline-0"
                placeholder="Last Name"
                name="lastName"
                type="text"
              />
            </div>
            <div className="flex flex-col">
              <label className="text-base font-bold text-black1">Email address</label>
              <Input
                className="border-b border-line py-4 outline-0"
                placeholder="company@domain.com"
                name="email"
                type="email"
              />
            </div>
            <div className="flex flex-col">
              <label className="text-base font-bold text-black1">Telephone</label>
              <Input
                className="border-b border-line py-4 outline-0"
                placeholder="Your phone number"
                name="telephone"
                type="tel"
              />
            </div>
          </div>

          <Line className="mt-17.25 mb-14.5" />

          {/* New Customer */}
          <SectionHeading text="New Customer" />
          <div className="max-w-263.75 mt-10.5 grid grid-cols-2 gap-x-10 gap-y-6">
            <div className="flex flex-col">
              <label className="text-base font-bold text-black1">Address 1</label>
              <Input
                className="border-b border-line py-4 outline-0"
                placeholder="4279 Zboncak Port Suite 6212"
                name="address1"
                type="text"
              />
            </div>
            <div className="flex flex-col">
              <label className="text-base font-bold text-black1">Address 2</label>
              <Input
                className="border-b border-line py-4 outline-0"
                placeholder="—"
                name="address2"
                type="text"
              />
            </div>
            <div className="flex flex-col">
              <label className="text-base font-bold text-black1">City</label>
              <Input
                className="border-b border-line py-4 outline-0"
                placeholder="Your city"
                name="city"
                type="text"
              />
            </div>
            <div className="flex flex-col">
              <label className="text-base font-bold text-black1">Post Code</label>
              <Input
                className="border-b border-line py-4 outline-0"
                placeholder="05228"
                name="postCode"
                type="text"
              />
            </div>
            <div className="flex flex-col">
              <label className="text-base font-bold text-black1">Division</label>
              <select
                name="division"
                className="border-b border-line py-4 outline-0 text-sm text-gray1 bg-transparent"
              >
                <option value="">Please select</option>
                <option value="dhaka">Dhaka</option>
                <option value="chattogram">Chattogram</option>
                <option value="sylhet">Sylhet</option>
              </select>
            </div>
            <div className="flex flex-col">
              <label className="text-base font-bold text-black1">District</label>
              <select
                name="district"
                className="border-b border-line py-4 outline-0 text-sm text-gray1 bg-transparent"
              >
                <option value="">Please select</option>
                <option value="dhaka">Dhaka</option>
                <option value="gazipur">Gazipur</option>
                <option value="narayanganj">Narayanganj</option>
              </select>
            </div>
          </div>

          <Line className="mt-17.25 mb-14.5" />

          {/* Your Password */}
          <SectionHeading text="Your Password" />
          <div className="max-w-263.75 mt-10.5 grid grid-cols-2 gap-x-10 gap-y-6">
            <div className="flex flex-col">
              <label className="text-base font-bold text-black1">Password</label>
              <Input
                className="border-b border-line py-4 outline-0"
                placeholder="Password"
                name="password"
                type="password"
              />
            </div>
            <div className="flex flex-col">
              <label className="text-base font-bold text-black1">Repeat Password</label>
              <Input
                className="border-b border-line py-4 outline-0"
                placeholder="Repeat password"
                name="repeatPassword"
                type="password"
              />
            </div>
          </div>

          <Line className="mt-17.25 mb-16.25" />

          {/* Agreement & Newsletter */}
          <div className="flex flex-col gap-6 text-sm text-gray1">
            <label className="flex items-center gap-3.5 cursor-pointer">
              <input type="checkbox" className="accent-black1 cursor-pointer" />
              <span>I have read and agree to the Privacy Policy</span>
            </label>

            <div className="flex items-center gap-8">
              <span>Subscribe Newsletter</span>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="radio"
                  name="newsletter"
                  value="yes"
                  className="accent-black1 cursor-pointer"
                />
                <span>Yes</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="radio"
                  name="newsletter"
                  value="no"
                  defaultChecked
                  className="accent-black1 cursor-pointer"
                />
                <span>No</span>
              </label>
            </div>
          </div>

          <PrimaryButton type="submit" text="Log in" className="mt-6.75" />
        </form>
      </Container>
    </section>
  );
};

export default SignUpIndex;
