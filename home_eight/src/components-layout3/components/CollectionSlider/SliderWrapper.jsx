import React from 'react'
import TopBrandPanel from './TopBrandPanel'
import HomeSlider from './HomeSlider'
import CollectionBigBanner from './CollectionBigBanner'
import DiscountBanner from './DiscountBanner'
import Services from './Services'

const SliderWrapper = () => {
  return (
    <div>
      <HomeSlider />
      <CollectionBigBanner />
      <Services />
      <DiscountBanner />
    </div>
  )
}

export default SliderWrapper
