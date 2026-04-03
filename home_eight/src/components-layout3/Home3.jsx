import React from 'react'
import HeaderWarper from './components/Header/HeaderWarper'
import Footer from './components/Header/Footer'
import SliderWrapper from './components/CollectionSlider/SliderWrapper'
import BannerWraper from './components/Banner/BannerWraper'
import MainTab from './components/Products/MainTab'

const Home = () => {
  return (
    <div>
      <HeaderWarper />
      <SliderWrapper />
      <MainTab />
      <BannerWraper />
      <Footer />
    </div>
  )
}

export default Home
