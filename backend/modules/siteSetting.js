import mongoose from "mongoose";

const siteSettingsSchema = new mongoose.Schema(
  {
    site_name: { type: String, default: "" },
    contact_phone: { type: String, default: "" },
    contact_email: { type: String, default: "" },
    contactable_person: { type: String, default: "" },
    fax: { type: String, default: "" },
    address: { type: String, default: "" },
    map_embed_url: { type: String, default: "" },

    main_category: { type: String, default: "Category" },
    main_filter: { type: String, default: "Category" },

    gst_no: { type: String, default: "" },

    color1: { type: String, default: "#000000" },
    menu_color: { type: String, default: "#000000" },
    menu_font_color: { type: String, default: "#000000" },
    body_font_color: { type: String, default: "#000000" },
    hover_color: { type: String, default: "#000000" },
    cms_theme_color: { type: String, default: "#000000" },
    cms_text_color: { type: String, default: "#000000" },

    facebook_url: { type: String, default: "" },
    twitter_url: { type: String, default: "" },
    linkeid_url: { type: String, default: "" },
    skype_url: { type: String, default: "" },

    meta_title: { type: String, default: "" },
    meta_keywords: { type: String, default: "" },
    meta_description: { type: String, default: "" },
    site_logo: { type: String, default: "" },
    terms_conditions: { type: String, default: "" },
    shop_by_size: { type: Boolean, default: false },

    select_all_product_info: { type: Boolean, default: false },
    select_all_product_filter: { type: Boolean, default: false },
    select_all_menu_setting: { type: Boolean, default: false },

    product_info: { type: [String], default: [] },
    product_filter: { type: [String], default: [] },
    menu_setting: { type: [String], default: [] },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("SiteSettings", siteSettingsSchema, "settings");
