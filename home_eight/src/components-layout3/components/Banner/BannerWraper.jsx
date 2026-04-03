import React from 'react'
import DealBanner from './DealBanner'
import RoundedCategory from './RoundedCategory'
import SectionTitle from './SectionTitle'
// import ProductTabs from "../products/ProductTabs";
import CollectionBanner from './CollectionBanner'
import Testimonial from './Testimonial'
import Instagram from './Instagram'
import BoxCategory from './BoxCategory'
import ProductSection from '../Products/ProductTabs'

const BannerWraper = () => {
  return (
    <div>
      <DealBanner />
      <RoundedCategory />
      <SectionTitle />
      <ProductSection />
      <CollectionBanner />
      <Testimonial />
      <Instagram />
      <BoxCategory />
    </div>
  )
}

export default BannerWraper
