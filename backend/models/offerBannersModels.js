import db from '../config/database.js'
// import database from '../config/db.js'

export const getOfferBanners = async () => {
  try {
    const query = `
      SELECT 
        id,
        title,
        image,
        sort_order,
        page_type,
        title_color,
        position,
        url
      FROM offerbanners
      WHERE active = '0' and sow = '1'
      ORDER BY sort_order ASC
    `

    const result = await db.executeQuery(query) // ✅ IMPORTANT

    return result
  } catch (error) {
    console.error('❌ Model Error (Offer Banners):', error.message)
    throw error
  }
}
