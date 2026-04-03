import React from 'react'
import HotDealSection from './HotDealSection'
import ProductSection from './ProductTabs'
import TabProduct from './TabProduct'
import CollectionBanner from './CollectionBanner '

const MainTab = () => {
  return (
    <>
      <TabProduct />
      {/* <ProductSection /> */}
      <HotDealSection />
      <CollectionBanner />
    </>
  )
}

export default MainTab
