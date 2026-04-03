import { basePath } from "../utils/basePath.js";
import siteSetting from "../modules/siteSetting.js";
const updateSiteSettings = async (req, res) => {
  try {
    const data = req.body;

    if (!data) {
      return res
        .status(404)
        .json({ success: false, message: "Data Not Found" });
    }

    let site_logo;

    // ✅ If a new image is uploaded
    if (req.file) {
      site_logo = req.file.path.replace(basePath, "");
    }

    const updateSiteSetting = await siteSetting.findOneAndUpdate(
      { id: 2 },
      {
        $set: {
          ...data,
          ...(site_logo && { site_logo }), // only update if new image exists
        },
      },
      { new: true },
    );

    res.status(200).json({
      success: true,
      message: "SiteSettings Updated SuccessFully",
      updateSiteSetting,
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ success: false, message: `Error ${err}` });
  }
};

const getSiteSettings = async (req, res) => {
  try {
    const getSiteSettings = await siteSetting.findOne({ id: 2 });
    if (!getSiteSettings) {
      return res.status(404).json({ success: false, message: "Not Found" });
    }
    res
      .status(200)
      .json({ success: true, message: "Fetch SuccessFully", getSiteSettings });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ success: false, message: `Error ${err}` });
  }
};

export { updateSiteSettings, getSiteSettings };
