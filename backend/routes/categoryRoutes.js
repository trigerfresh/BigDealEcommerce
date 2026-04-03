import express from 'express'
import {
  getActivePrimaryCategoriesData,
  getRestorePrimaryCategoriesData,
  getSinglPrimaryCategory,
  getCreatePrimaryCategory,
  getSearchActivePrimaryCategory,
  getSearchRestorePrimaryCategory,
  downloadPrimaryCategories,
  updatePrimaryCategory,
  getAllPrimaryCategories,
  uploadBulkPrimaryCategories,
  downloadPrimaryCategoriesTemplate,
  deletePrimaryCategory,
} from '../controller/primarycatcontroller.js'
import {
  getAllCategories,
  getActiveCategoriesData,
  getRestoreCategoriesData,
  createCategory,
  deleteCategory,
  getSinglCategoryDetail,
  getSearchActiveCategory,
  getSearchRestoreCategory,
  updateCategory,
  downloadCategories,
  downloadCategoriesTemplate,
  uploadBulkCategories,
} from '../controller/categoriesController.js'
import { upload } from '../middleware/upload.js'
import {
  createSubCategory,
  deleteSubCategory,
  downloadSubCategoriesTemplate,
  getActiveSubCategoriesData,
  getRestoreSubCategoriesData,
  getSearchSubCategory,
  getSinglSubCategoryDetail,
  getSubCategories,
  updateSubCategory,
  uploadBulkSubCategories,
} from '../controller/subCategoriesController.js'
import {
  createChildCategory,
  deleteChildCategory,
  downloadChildCategoriesTemplate,
  getAllChildCategories,
  getChildCategoriesData,
  getSearchChildCategory,
  getSinglChildCategoryDetail,
  updateChildCategory,
  uploadBulkChildCategories,
} from '../controller/childCategoryController.js'
import {
  createNewBanner,
  deleteBanner,
  getActiveBanners,
  getBannerDetails,
  getRestoreBanners,
  searchActiveBanners,
  searchRestoreBanners,
  updateBannerData,
} from '../controller/bannercontroller.js'
import {
  addNewProductDetails,
  addProductDescription,
  addProductMetaData,
  getAllImagesData,
  getAllProductsWithDetails,
  getAllRejectProductsWithDetails,
  getAllRestoreProductsWithDetails,
  getPendingProducts,
  getProductDataForEdit,
  setProductDiscount,
  setProductPrice,
  updateProductDetails,
  uploadImagesOfProduct,
  rejectProduct,
  approvedProduct,
  restoreProduct,
  deleteProduct,
} from '../controller/productController.js'
const router = express.Router()

// primarycategory
router.get('/activeprimarycategories', getActivePrimaryCategoriesData)
router.get('/restoreprimarycategories', getRestorePrimaryCategoriesData)
router.get('/singleprimarycategory', getSinglPrimaryCategory)
router.post('/deleteprimarycategory', deletePrimaryCategory)
router.post(
  '/createprimarycategory',
  upload.single('file'),
  getCreatePrimaryCategory,
)
router.get('/searchactiveprimarycategory', getSearchActivePrimaryCategory)
router.get('/searchrestoreprimarycategory', getSearchRestorePrimaryCategory)
router.get('/primarycategories/download', downloadPrimaryCategories)
router.post(
  '/updateprimarycategory',
  upload.single('file'),
  updatePrimaryCategory,
)
router.get('/getallprimarycategories', getAllPrimaryCategories)
router.post(
  '/primarycategories-upload-bulk',
  upload.single('file'),
  uploadBulkPrimaryCategories,
)
router.get(
  '/primarycategories-template/download',
  downloadPrimaryCategoriesTemplate,
)

// ----------- Categories Routers ------------------------------
router.get('/getallcategoriesforselector', getAllCategories)
router.get('/getallactivecategories', getActiveCategoriesData)
router.get('/getallrestorecategories', getRestoreCategoriesData)
router.post('/createcategory', createCategory)
router.post('/deletecategory', deleteCategory)
router.get('/singlecategory', getSinglCategoryDetail)
router.get('/searchactiveCategory', getSearchActiveCategory)
router.get('/searchrestoreCategory', getSearchRestoreCategory)
router.post('/updatecategory', upload.single('file'), updateCategory)
router.get('/categories/download', downloadCategories)
router.get('/categories-template/download', downloadCategoriesTemplate)
router.post(
  '/categories-upload-bulk',
  upload.single('file'),
  uploadBulkCategories,
)

// ----------- SubCategories Routers ------------------------------
router.get('/getactivesubcategoriesdata', getActiveSubCategoriesData)
router.get('/getrestoresubcategoriesdata', getRestoreSubCategoriesData)
router.get('/getallsubcategories', getSubCategories)
router.post('/createsubcategory', upload.single('file'), createSubCategory)

router.get('/singlesubcategory', getSinglSubCategoryDetail)
router.post('/updatesubcategory', upload.single('file'), updateSubCategory)
router.post('/deletesubcategory', deleteSubCategory)
router.get('/searchsubcategory', getSearchSubCategory)
router.get('/subcategory-template/download', downloadSubCategoriesTemplate)
router.post(
  '/subcategories-upload-bulk',
  upload.single('file'),
  uploadBulkSubCategories,
)

// --------------- ChildCategories -------------------------------
router.get('/getallchildcategoriesdata', getChildCategoriesData)
router.get('/getallchildcategories', getAllChildCategories)
router.post('/createchildcategory', upload.single('file'), createChildCategory)
router.post('/deletechildcategory', deleteChildCategory)
router.get('/getsinglechildcategory', getSinglChildCategoryDetail)
router.post('/updatechildcategory', upload.single('file'), updateChildCategory)
router.get('/searchchildcategory', getSearchChildCategory)
router.get(
  '/childcategories-template/download',
  downloadChildCategoriesTemplate,
)
router.post(
  '/childcategories-upload-bulk',
  upload.single('file'),
  uploadBulkChildCategories,
)

// ---------------- banner ---------------------
router.post('/create-new-banner', upload.single('file'), createNewBanner)
router.get('/get-active-banners', getActiveBanners)
router.get('/get-restore-banners', getRestoreBanners)
router.get('/get-banner-details', getBannerDetails)
router.put('/updatebannerdata', upload.single('file'), updateBannerData)
router.get('/delete-banner', deleteBanner)
router.get('/search-active-banners', searchActiveBanners)
router.get('/search-restore-banners', searchRestoreBanners)

// ----------- Products Routers ------------------------------
router.get('/allproductswithdetails', getAllProductsWithDetails)
router.get('/allrejectedproductswithdetails', getAllRejectProductsWithDetails)
router.get('/allrestoreproductswithdetails', getAllRestoreProductsWithDetails)
router.post('/addnewproductdetails', addNewProductDetails)
router.get('/getpendingproducts', getPendingProducts)
router.get('/getsingleproductdetails', getProductDataForEdit)
router.post('/updateProductDetails', updateProductDetails)
router.post(
  '/upload-images',
  upload.fields([
    { name: 'image1', maxCount: 1 },
    { name: 'image2', maxCount: 1 },
    { name: 'image3', maxCount: 1 },
    { name: 'image4', maxCount: 1 },
    { name: 'image5', maxCount: 1 },
    { name: 'image6', maxCount: 1 },
    { name: 'image7', maxCount: 1 },
  ]),
  uploadImagesOfProduct,
)
router.get('/getallimages', getAllImagesData)
// router.get('/getproductmetadata', getProductMetaData)
router.post('/productmetadata', addProductMetaData)
// router.put('/updateproductmetadata', updateProductMetaData)
router.post('/set-product-discount', setProductDiscount)
// router.get('/get-product-discount', getProductDiscount)
router.post('/add-product-description', addProductDescription)
// router.get('/get-product-description', getProductDescription)
router.post('/set-product-price', setProductPrice)
// router.get('/get-product-price', getProductPrice)
// router.put('/update-product-price', updateProductPrice)
router.get('/delete-product', deleteProduct)
router.get('/approved-product', approvedProduct)
// router.get('/product-template/download', getProductTemplate)
// router.post('/product-upload-bulk', upload.single('file'), uploadBulkProducts)
// router.get('/get-bulk-img-upload-data', getBulkImgUploadData)
router.get('/reject-product', rejectProduct)
router.get('/restore-product', restoreProduct)

// module.exports = router;
export default router
