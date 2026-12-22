import React, { useState } from 'react'
import Container from '../../components/common/Container'
import Testing from '../../components/test/Testing'
import { decrement, increment, incrementByAmount } from '../../slices/counterSlice'
import { useDispatch, useSelector } from 'react-redux'
import NewArrivals from "./NewArrivals";
import SpecialOffer from './SpecialOffer'
import PhoneOfTheYear from './PhoneOfTheYear'
import AdsBanner from "./AdsBanner";
