// ✅ 2. Home.jsx (MOVE ALL UI HERE)
import MegaStore from './HomeSlider/MegaStore'
import Services from './Services/Services.jsx'
import NewProduct from './NewProduct/NewProduct.jsx'
import CollectionBanner from './CollectionBanner/CollectionBanner.jsx'
import SaleBanner from './SaleBanner/SaleBanner'
import SaleBanner_1 from './SaleBanner/SaleBanner_1.jsx'
import Deals from './Deals/Deals.jsx'
import CategoryProducts from './CategoryProducts/CategoryProducts.jsx'
import DiscountBanner from './DiscountBanner/DiscountBanner'
import HappyClients from './HappyClients/HappyClients.jsx'
import FearturedBrands from './FeaturedBrands/FearturedBrands.jsx'

const Home_1 = () => {
  return (
    <>
      <MegaStore style={{ fontFamily: "'PT Sans', sans-serif" }} />
      <Services style={{ fontFamily: "'PT Sans', sans-serif" }} />
      <NewProduct />
      <CollectionBanner />
      <SaleBanner />
      <SaleBanner_1 />
      <Deals />
      <CategoryProducts />
      <DiscountBanner />
      <HappyClients />
      <FearturedBrands />
    </>
  )
}

export default Home_1
