import express from "express";
import AdminSchema from "../modules/admin.js";
import User from "../modules/user.js";
import userAuth from "../middleware/adminAuth.js";
import { upload } from "../middleware/upload.js";
import {
  getActivePrimaryCategoriesData,
  getRestorePrimaryCategoriesData,
  getSinglPrimaryCategory,
  getCreatePrimaryCategory,
  deletePrimaryCategory,
  updatePrimaryCategory,
  getSearchActivePrimaryCategory,
  getSearchRestorePrimaryCategory,
  downloadPrimaryCategories,
  getAllPrimaryCategories,
  downloadPrimaryCategoriesTemplate,
  uploadBulkPrimaryCategories,
} from "../controllers/primaryCategoriesController.js";
import {
  getActiveCategoriesData,
  getRestoreCategoriesData,
  createCategory,
  deleteCategory,
  getSinglCategoryDetail,
  getSearchActiveCategory,
  getSearchRestoreCategory,
  updateCategory,
  downloadCategories,
  getAllCategories,
  downloadCategoriesTemplate,
  uploadBulkCategories,
} from "../controllers/categoriesController.js";
import {
  getActiveSubCategoriesData,
  getRestoreSubCategoriesData,
  createSubCategory,
  getSinglSubCategoryDetail,
  updateSubCategory,
  deleteSubCategory,
  getSearchSubCategory,
  getSubCategories,
  downloadSubCategoriesTemplate,
  uploadBulkSubCategories,
} from "../controllers/subCategoriesController.js";
import {
  getChildCategoriesData,
  getAllChildCategories,
  createChildCategory,
  deleteChildCategory,
  getSinglChildCategoryDetail,
  updateChildCategory,
  getSearchChildCategory,
  downloadChildCategoriesTemplate,
  uploadBulkChildCategories,
} from "../controllers/childCategoriesController.js";

import {
  getAllServiceList,
  getServiceDetails,
} from "../controllers/serviceController.js";

import { getAllCountryName } from "../controllers/countryController.js";
import { getAllStateName } from "../controllers/stateController.js";
import { getAllCityList } from "../controllers/cityController.js";

import {
  createNewBanner,
  getActiveBanners,
  getRestoreBanners,
  getBannerDetails,
  updateBannerData,
  deleteBanner,
  searchActiveBanners,
  searchRestoreBanners,
} from "../controllers/bannerController.js";

import {
  createNewOfferBanner,
  getActiveOfferBanners,
  getRestoreOfferBanners,
  getOfferBannerDetails,
  updateOfferBannerData,
  deleteOfferBanner,
  searchActiveOfferBanners,
  searchRestoreOfferBanners,
} from "../controllers/offerBannersController.js";

import {
  createNewBrand,
  getActiveBrands,
  getRestoreBrands,
  getBrandDetails,
  updateBrandData,
  deleteBrand,
  searchActiveBrands,
  searchRestoreBrands,
} from "../controllers/brandController.js";

import {
  getAllProductsWithDetails,
  addNewProductDetails,
  getPendingProducts,
  getProductDataForEdit,
  updateProductDetails,
  uploadImagesOfProduct,
  getAllImagesData,
  getProductMetaData,
  addProductMetaData,
  updateProductMetaData,
  setProductDiscount,
  getProductDiscount,
  addProductDescription,
  getProductDescription,
  setProductPrice,
  getProductPrice,
  updateProductPrice,
  deleteProduct,
  approvedProduct,
  getProductTemplate,
  uploadBulkProducts,
  getBulkImgUploadData,
  uploadSingleImg,
  searchProductBySKUCode,
  uploadMultipleImages,
  rejectProduct,
  restoreProduct,
  getAllRejectProductsWithDetails,
  getAllRestoreProductsWithDetails,
} from "../controllers/productsController.js";

import {
  getProductInfo,
  addProductSpecifications,
  updateProSpec,
} from "../controllers/productSpecificationsController.js";

import {
  createDesignType,
  getActiveDesignType,
  getRestoreDesignType,
  getDesignTypeDetails,
  updateDesignType,
  deleteDesignType,
  searchDesignTypeActive,
  searchDesignTypeRestore,
} from "../controllers/designTypeController.js";

import {
  getActiveStaticPages,
  getRestoreStaticPages,
  createNewStaticPage,
  deleteStaticPage,
  getStaticPageData,
  updateStaticPage,
  searchRestoreStaticPages,
  searchActiveStaticPages,
} from "../controllers/staticPagesController.js";

import {
  getRestoreUnitMeasurement,
  getActiveUnitMeasurement,
  createNewUnitMeasurement,
  deleteUnitMeasurement,
  getUnitOfMeasurementData,
  updateUnitMeasurement,
  searchRestoreUnitMeasurement,
  searchActiveUnitMeasurement,
} from "../controllers/UnitMeasurementController.js";

import { getAllCatalogue } from "../controllers/catalogueController.js";

import {
  getRestoreCustomers,
  getActiveCustomers,
  submitCustomerData,
  getCustomerData,
  deleteCustomer,
} from "../controllers/customersController.js";

import {
  createNewVendor,
  getVendorDetails,
  getRestoreSellerData,
  getApprovedSellerData,
  getPenddingSellerData,
  deleteVendor,
  updateVendorData,
  approvedSeller,
} from "../controllers/vendorController.js";

import {
  getRestoreTestimonial,
  getActiveTestimonial,
  createTestimonial,
  deleteTestimonial,
  getTestimonialDetails,
  updateTestimonial,
} from "../controllers/testimonialController.js";

import {
  getProductSuggestion,
  deleteProductSuggestion,
} from "../controllers/productSuggestionController.js";

import { getGSTRules, searchGSTRules } from "../controllers/getRules.js";
import {
  getHSNRules,
  searchHSNRules,
  updateHSNGSTValue,
} from "../controllers/hsnRules.js";

import {
  getDiscountApplyBy,
  getDiscountApplicableOn,
  createDiscount,
  getActiveDiscount,
  getDiscountDetails,
  updateDiscountData,
  deleteDiscount,
  getRestoreDiscount,
  restoreDiscount,
  getAllDiscountReport,
} from "../controllers/discountController.js";

import {
  saveCourier,
  getAllCouriersOption,
  updateCourierData,
  deleteCourier,
  getAllDeleteCouriers,
} from "../controllers/courierController.js";

import {
  getChangeOrders,
  getAllOrders,
  getAllInvoiceDetails,
  getAllFailedOrder,
  getShowDetails,
  getPaymentsData,
  downloadPayments,
} from "../controllers/ordersController.js";

import { getAbandoncart } from "../controllers/abandonCartController.js";

import {
  getAllLabels,
  deleteLabel,
  updateLabel,
  restoreLabel,
  searchByQuery,
} from "../controllers/labelSettingController.js";

import {
  updateSiteSettings,
  getSiteSettings,
} from "../controllers/siteSettingsController.js";

import {
  getAllStock,
  getLowStock,
  getOutStock,
  updateStockData,
  deleteStockItem,
  restoreStockItem,
  searchStock,
  getAddNewStockExcelTemplate,
  getAddOldStockExcelTemplate,
  uploadBulkStock,
} from "../controllers/inventoryController.js";

import {
  getUSDPriceData,
  searchUSDPriceData,
} from "../controllers/usdPriceController.js";

import {
  getAllOrdersSummary,
  downloadOrdersSummary,
} from "../controllers/orderSummaryController.js";

import {
  createUser,
  getAllUsersData,
  getUserAccess,
  getUserData,
  updateUser,
  searchUser,
  downloadUsersData,
  deleteUser,
  getSideBarDetails,
  setUserAccessRole,
  getUserAccessRole,
  updateUserAccessRole,
  userAccessAccordingToConductions,
} from "../controllers/userController.js";

import {
  accessRoleModules,
  accessRoleDetails,
  setAdminAndExecutiveRoleAccess,
  setRoleAccess,
  getRoleAccessData,
  getDetailAccessAccordingToUser,
} from "../controllers/accessRoleController.js";

import {
  getDataContactUs,
  deleteMessage,
  searchContactUs,
} from "../controllers/contactUsController.js";

import { getCPXData } from "../controllers/productDesignTypeController.js";

import {
  addNewWareHouse,
  getNewWareHouseData,
  deleteWarehouse,
} from "../controllers/warehouseController.js";

import {
  getAllRejectedReviews,
  getAllApprovedReviews,
  getAllPendingReviews,
  rejectReviews,
  approvedReviews,
  getDetailsReview,
} from "../controllers/reviewsController.js";

import {
  getDashboardData,
  getProductSalesData,
} from "../controllers/dashboardController.js";

const router = express.Router();

router.get("/check", userAuth, async (req, res) => {
  try {
    const { adminId } = req.user;
    const userDetails = await User.findOne({ _id: adminId });
    res.json({ success: true, message: "User Details", userDetails });
  } catch (err) {
    console.log(err);
  }
});

router.post("/logout", (req, res) => {
  try {
    console.log("logout request");
    res.clearCookie("admintoken", { path: "/" });
    res.send("Logged out successfully");
  } catch (err) {
    console.log(err);
    return res.json({ success: false, message: "fail to logout" });
  }
});

// --------------- Dashboard Data ------------
router.get("/get-dashboard-data", getDashboardData);
router.get("/chart-data", getProductSalesData);
// --------------- warehouse ------------------
router.post("/add-new-warehouse", addNewWareHouse);
router.get("/get-warehouse-data", getNewWareHouseData);
router.get("/delete-warehouse", deleteWarehouse);
// --------------- reviews ------------------
router.get("/get-all-rejected-reviews", getAllRejectedReviews);
router.get("/get-all-approved-reviews", getAllApprovedReviews);
router.get("/get-all-pending-reviews", getAllPendingReviews);
router.get("/approved-review", approvedReviews);
router.get("/get-details-review", getDetailsReview);
router.get("/reject-review", rejectReviews);

// --------------- ContactUs -----------------
router.get("/get-contact-us-data", getDataContactUs);
router.get("/delete-message", deleteMessage);
router.get("/search-contact-us", searchContactUs);

// ---------------------------------------------
router.post("/upload-single-images", upload.single("file"), uploadSingleImg);
router.get("/search-product-by-sku-code", searchProductBySKUCode);
router.post(
  "/upload-multiple-images",
  upload.array("files", 10),
  uploadMultipleImages,
);
// ----------------- CPX -----------------------
router.get("/get-cpx-data", getCPXData);

// ----------------- Access Roles ---------------
router.put("/access-role-modules", accessRoleModules);
router.put("/access-role-details", accessRoleDetails);
router.post("/set-role-access", setRoleAccess);
router.get("/get-role-access-data", getRoleAccessData);
router.get("/get-detail-access-data", userAuth, getDetailAccessAccordingToUser);

// ----------------- User ------------------------
router.post("/create-user", userAuth, upload.single("userfile"), createUser);
router.get("/get-all-users", getAllUsersData);
router.get("/get-user-data", getUserData);
router.put("/update-user", upload.single("userfile"), updateUser);
router.get("/search-user", searchUser);
router.get("/download-users-data", downloadUsersData);
router.get("/delete-user", deleteUser);
router.get("/get-modules", getSideBarDetails);
router.post("/user-access", setUserAccessRole);
router.get("/get-user-access-data", getUserAccessRole);
router.post("/user-access-role-update", updateUserAccessRole);
router.post("/role-module-admin-executive", setAdminAndExecutiveRoleAccess);
router.get(
  "/userAccessAccordingToConductions",
  userAuth,
  userAccessAccordingToConductions,
);

// ------------------ OrderSummary ----------------
router.get("/download-order-summary-data", downloadOrdersSummary);
router.get("/get-all-orders-summary", getAllOrdersSummary);

// ------------------ USD Price --------------------
router.get("/get-usd-price-data", getUSDPriceData);
router.get("/search-currency", searchUSDPriceData);

// ------------------ Inventory ----------------------
router.get("/get-all-stock", getAllStock);
router.get("/get-out-stock", getOutStock);
router.get("/get-low-stock", getLowStock);
router.get("/delete-stock-item", deleteStockItem);
router.get("/restore-stock-item", restoreStockItem);
router.get("/update-stock-data", updateStockData);
router.get("/search-stock", searchStock);
router.post("/stock-upload-bulk", upload.single("file"), uploadBulkStock);
router.get("/add-new-stock-template/download", getAddNewStockExcelTemplate);
router.get("/add-old-stock-template/download", getAddOldStockExcelTemplate);

// ------------------ label Setting --------------------
router.get("/get-all-labels", getAllLabels);
router.get("/restore-label", restoreLabel);
router.get("/delete-label", deleteLabel);
router.get("/update-label", updateLabel);
router.get("/search-label", searchByQuery);

// -------------------- SiteSettings ---------------------
router.post("/update-siteSettings", upload.single("file"), updateSiteSettings);
router.get("/get-siteSettings", getSiteSettings);

// -------------------- Abandon cart -----------------------

router.get("/get-abandon-cart", getAbandoncart);

// --------------------- payments ---------------------------

router.get("/get-payments-data", getPaymentsData);
router.get("/download-payments-data", downloadPayments);

// --------------------- E-Commerce -----------------------------

router.get("/get-change-orders", getChangeOrders);
router.get("/get-orders", getAllOrders);
router.get("/get-invoice-details", getAllInvoiceDetails);
router.get("/get-failed-orders", getAllFailedOrder);
router.get("/get-show-details", getShowDetails);

// --------------- Courier ----------------------
router.post("/save-courier-details", upload.single("file"), saveCourier);
router.get("/get-all-couriers", getAllCouriersOption);
router.put("/update-courier-details", upload.single("file"), updateCourierData);
router.get("/delete-courier", deleteCourier);
router.get("/get-all-delete-couriers", getAllDeleteCouriers);

// ---------------- HSN --------------------------

router.get("/get-hsn-rules", getHSNRules);
router.get("/search-get-hsn-rules", searchHSNRules);
router.put("/update-hsn-gst-value", updateHSNGSTValue);

// ---------------- Discount ----------------------
router.get("/get-discount-apply-by", getDiscountApplyBy);
router.get("/get-discount-applicable-on", getDiscountApplicableOn);
router.post("/create-discount", createDiscount);
router.get("/get-active-discount", getActiveDiscount);
router.get("/get-restore-discount", getRestoreDiscount);
router.get("/get-discount-report", getAllDiscountReport);
router.get("/get-discount-details", getDiscountDetails);
router.put("/update-discount", updateDiscountData);
router.get("/delete-discount", deleteDiscount);
router.get("/restore-discount", restoreDiscount);

// --------------- Product Suggestion -----------

router.get("/get-product-suggestion", getProductSuggestion);
router.get("/delete-product-suggestion", deleteProductSuggestion);

// --------------- gstRules ------------------
router.get("/get-gst-rules", getGSTRules);
router.get("/search-get-rules", searchGSTRules);

// ---------------- brand ---------------------
router.post(
  "/create-new-brand",
  upload.fields([
    { name: "brandLogo", maxCount: 1 },
    { name: "brandBanner", maxCount: 1 },
  ]),
  createNewBrand,
);
router.get("/get-active-brands", getActiveBrands);
router.get("/get-restore-brands", getRestoreBrands);
router.get("/get-brand-details", getBrandDetails);
router.put(
  "/update-brand-data",
  upload.fields([
    { name: "brandLogo", maxCount: 1 },
    { name: "brandBanner", maxCount: 1 },
  ]),
  updateBrandData,
);
router.get("/delete-brand", deleteBrand);
router.get("/search-active-brands", searchActiveBrands);
router.get("/search-restore-brands", searchRestoreBrands);

// ---------------- Customers ------------------
router.post("/submit-customer-details", submitCustomerData);
router.get("/get-customer-data", getCustomerData);
router.get("/delete-customer", deleteCustomer);

// ---------------- testimonial ----------------

router.get("/get-active-testimonial", getActiveTestimonial);
router.get("/get-restore-testimonial", getRestoreTestimonial);
router.post("/create-testimonial", upload.single("file"), createTestimonial);
router.post("/update-testimonial", upload.single("file"), updateTestimonial);
router.get("/get-testimonial-details", getTestimonialDetails);
router.get("/delete-testimonial", deleteTestimonial);

// ----------------- Vendor ---------------------
router.post("/create-new-vendor", createNewVendor);
router.put("/update-vendor-data", updateVendorData);
router.get("/seller-approved", approvedSeller);
router.get("/delete-vendor", deleteVendor);
router.get("/vendor-details", getVendorDetails);
router.get("/get-restore-seller-data", getRestoreSellerData);
router.get("/get-approved-seller-data", getApprovedSellerData);
router.get("/get-pedding-seller-data", getPenddingSellerData);

// ----------------- Disgen Type ----------------
router.post("/create-new-design-type", createDesignType);
router.get("/get-active-designtype", getActiveDesignType);
router.get("/get-restore-designtype", getRestoreDesignType);
router.get("/designtype-details", getDesignTypeDetails);
router.put("/update-design-type", updateDesignType);
router.get("/delete-designtype", deleteDesignType);
router.get("/search-active-design-type", searchDesignTypeActive);
router.get("/search-restore-design-type", searchDesignTypeRestore);

// ----------- PrimaryCategories Routers ------------------------------
router.get("/activeprimarycategories", getActivePrimaryCategoriesData);
router.get("/restoreprimarycategories", getRestorePrimaryCategoriesData);
router.get("/singleprimarycategory", getSinglPrimaryCategory);
router.post("/deleteprimarycategory", deletePrimaryCategory);
router.post(
  "/createprimarycategory",
  upload.single("file"),
  getCreatePrimaryCategory,
);
router.get("/searchactiveprimarycategory", getSearchActivePrimaryCategory);
router.get("/searchrestoreprimarycategory", getSearchRestorePrimaryCategory);
router.get("/primarycategories/download", downloadPrimaryCategories);
router.post(
  "/updateprimarycategory",
  upload.single("file"),
  updatePrimaryCategory,
);
router.get("/getallprimarycategories", getAllPrimaryCategories);
router.post(
  "/primarycategories-upload-bulk",
  upload.single("file"),
  uploadBulkPrimaryCategories,
);
router.get(
  "/primarycategories-template/download",
  downloadPrimaryCategoriesTemplate,
);

// ----------- Categories Routers ------------------------------
router.get("/getallcategoriesforselector", getAllCategories);
router.get("/getallactivecategories", getActiveCategoriesData);
router.get("/getallrestorecategories", getRestoreCategoriesData);
router.post("/createcategory", createCategory);
router.post("/deletecategory", deleteCategory);
router.get("/singlecategory", getSinglCategoryDetail);
router.get("/searchactiveCategory", getSearchActiveCategory);
router.get("/searchrestoreCategory", getSearchRestoreCategory);
router.post("/updatecategory", upload.single("file"), updateCategory);
router.get("/categories/download", downloadCategories);
router.get("/categories-template/download", downloadCategoriesTemplate);
router.post(
  "/categories-upload-bulk",
  upload.single("file"),
  uploadBulkCategories,
);
// ----------- Products Routers ------------------------------
router.get("/allproductswithdetails", getAllProductsWithDetails);
router.get("/allrejectedproductswithdetails", getAllRejectProductsWithDetails);
router.get("/allrestoreproductswithdetails", getAllRestoreProductsWithDetails);
router.post("/addnewproductdetails", addNewProductDetails);
router.get("/getpendingproducts", getPendingProducts);
router.get("/getsingleproductdetails", getProductDataForEdit);
router.post("/updateProductDetails", updateProductDetails);
router.post(
  "/upload-images",
  upload.fields([
    { name: "image1", maxCount: 1 },
    { name: "image2", maxCount: 1 },
    { name: "image3", maxCount: 1 },
    { name: "image4", maxCount: 1 },
    { name: "image5", maxCount: 1 },
    { name: "image6", maxCount: 1 },
    { name: "image7", maxCount: 1 },
  ]),
  uploadImagesOfProduct,
);
router.get("/getallimages", getAllImagesData);
router.get("/getproductmetadata", getProductMetaData);
router.post("/productmetadata", addProductMetaData);
router.put("/updateproductmetadata", updateProductMetaData);
router.post("/set-product-discount", setProductDiscount);
router.get("/get-product-discount", getProductDiscount);
router.post("/add-product-description", addProductDescription);
router.get("/get-product-description", getProductDescription);
router.post("/set-product-price", setProductPrice);
router.get("/get-product-price", getProductPrice);
router.put("/update-product-price", updateProductPrice);
router.get("/delete-product", deleteProduct);
router.get("/approved-product", approvedProduct);
router.get("/product-template/download", getProductTemplate);
router.post("/product-upload-bulk", upload.single("file"), uploadBulkProducts);
router.get("/get-bulk-img-upload-data", getBulkImgUploadData);
router.get("/reject-product", rejectProduct);
router.get("/restore-product", restoreProduct);

// ------------ Product Specifications --------------------
router.get("/getproductinfo", getProductInfo);
router.post("/prospecifications", addProductSpecifications);
router.put("/updateprospecifications", updateProSpec);

// ----------- SubCategories Routers ------------------------------
router.get("/getactivesubcategoriesdata", getActiveSubCategoriesData);
router.get("/getrestoresubcategoriesdata", getRestoreSubCategoriesData);
router.get("/getallsubcategories", getSubCategories);
router.post("/createsubcategory", upload.single("file"), createSubCategory);

router.get("/singlesubcategory", getSinglSubCategoryDetail);
router.post("/updatesubcategory", upload.single("file"), updateSubCategory);
router.post("/deletesubcategory", deleteSubCategory);
router.get("/searchsubcategory", getSearchSubCategory);
router.get("/subcategory-template/download", downloadSubCategoriesTemplate);
router.post(
  "/subcategories-upload-bulk",
  upload.single("file"),
  uploadBulkSubCategories,
);

// --------------- ChildCategories -------------------------------
router.get("/getallchildcategoriesdata", getChildCategoriesData);
router.get("/getallchildcategories", getAllChildCategories);
router.post("/createchildcategory", upload.single("file"), createChildCategory);
router.post("/deletechildcategory", deleteChildCategory);
router.get("/getsinglechildcategory", getSinglChildCategoryDetail);
router.post("/updatechildcategory", upload.single("file"), updateChildCategory);
router.get("/searchchildcategory", getSearchChildCategory);
router.get(
  "/childcategories-template/download",
  downloadChildCategoriesTemplate,
);
router.post(
  "/childcategories-upload-bulk",
  upload.single("file"),
  uploadBulkChildCategories,
);

// --------------- Extra data api's ---------------------------
router.get("/getallcountries", getAllCountryName);
router.get("/getallstates", getAllStateName);
router.get("/getallservice", getAllServiceList);
router.get("/getallcities", getAllCityList);
router.get("/getservicedetails", getServiceDetails);

// ---------------- banner ---------------------
router.post("/create-new-banner", upload.single("file"), createNewBanner);
router.get("/get-active-banners", getActiveBanners);
router.get("/get-restore-banners", getRestoreBanners);
router.get("/get-banner-details", getBannerDetails);
router.put("/updatebannerdata", upload.single("file"), updateBannerData);
router.get("/delete-banner", deleteBanner);
router.get("/search-active-banners", searchActiveBanners);
router.get("/search-restore-banners", searchRestoreBanners);

// ---------------- offer banner ---------------------
router.post(
  "/create-new-offer-banner",
  upload.single("file"),
  createNewOfferBanner,
);
router.get("/get-active-offer-banners", getActiveOfferBanners);
router.get("/get-restore-offer-banners", getRestoreOfferBanners);
router.get("/get-offer-banner-details", getOfferBannerDetails);
router.put(
  "/update-offer-banner-data",
  upload.single("file"),
  updateOfferBannerData,
);
router.get("/delete-offer-banner", deleteOfferBanner);
router.get("/search-active-offer-banners", searchActiveOfferBanners);
router.get("/search-restore-offer-banners", searchRestoreOfferBanners);

// ------------------ Static Pages -----------------------
router.get("/get-active-static-pages", getActiveStaticPages);
router.get("/get-restore-static-pages", getRestoreStaticPages);
router.post("/create-new-static-page", createNewStaticPage);
router.get("/delete-static-page", deleteStaticPage);
router.put("/update-static-page", updateStaticPage);
router.get("/get-staticpage-data", getStaticPageData);
router.get("/search-active-static-pages", searchActiveStaticPages);
router.get("/search-restore-static-pages", searchRestoreStaticPages);

// ------------------- UnitMeasurement -------------------------
router.get("/get-active-unit-of-measurements", getActiveUnitMeasurement);
router.get("/get-restore-unit-of-measurements", getRestoreUnitMeasurement);
router.post("/create-new-unit-measurement", createNewUnitMeasurement);
router.get("/delete-unit-of-measurement", deleteUnitMeasurement);
router.get("/get-unit-of-measurement-data", getUnitOfMeasurementData);
router.put("/update-unit-measurement", updateUnitMeasurement);
router.get("/search-active-unit-measurement", searchActiveUnitMeasurement);
router.get("/search-restore-unit-measurement", searchRestoreUnitMeasurement);

// -------------------- catalogue ----------------------------
router.get("/get-catalogue", getAllCatalogue);

// --------------------- Customers ------------------------
router.get("/get-active-customers", getActiveCustomers);
router.get("/get-restore-customers", getRestoreCustomers);
router.get("/get-user-access", userAuth, getUserAccess);

export default router;
