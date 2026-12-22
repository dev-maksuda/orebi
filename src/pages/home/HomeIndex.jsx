import React, { useState } from "react";
import Container from "../../components/common/Container";
import Testing from "../../components/test/Testing";
import { decrement, increment, incrementByAmount } from "../../slices/counterSlice";
import { useDispatch, useSelector } from "react-redux";
import Banner from "./Banner";
import NewArrivals from "./NewArrivals";
import SpecialOffer from "./SpecialOffer";
import PhoneOfTheYear from "./PhoneOfTheYear";
import AdsBanner from "./AdsBanner";

const HomeIndex = () => {
  const [show, setShow] = useState(true);

  const count = useSelector((state) => state.counter.value);
  const user = useSelector((state) => state.userData);

  const dispatch = useDispatch();

  console.log(user);

  return (
    <>
      <Banner />
      <div className="py-20">
        <Container>
          <div>
            Name: {user.name}
            <br />
            Class: {user.class}
            <br />
            Address: {user.address}
            <br />
          </div>
          <button onClick={() => dispatch(decrement())}>Decrement</button>
          <h1 className="text-2xl text-red-500 py-10">Count: {count}</h1>
          <button onClick={() => dispatch(incrementByAmount(5))}>increment</button>
          <Testing value={show} changeState={setShow} />
        </Container>
      </div>
      <AdsBanner />
      <NewArrivals />
      <SpecialOffer sectionTitle="Our Bestsellers" />
      <PhoneOfTheYear />
      <SpecialOffer sectionTitle="Special Offers" />
    </>
  );
};

export default HomeIndex;
