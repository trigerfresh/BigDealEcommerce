import { getTestimonials } from '../models/testimonialsModel.js'

export const getTestimonial = async (req, res) => {
  try {
    const products = await getTestimonials()

    const formattedProducts = products.map((item) => {
      // Convert HTML description to plain text
      let plainDescription = item.comments || ''
      if (plainDescription) {
        // Create a temporary DOM element and extract text content
        const tempDiv = { innerHTML: plainDescription, textContent: '' }
        tempDiv.textContent = plainDescription.replace(/<\/?[^>]+(>|$)/g, '') // Remove all HTML tags
        plainDescription = tempDiv.textContent
      }

      return {
        id: item.testimonial_id,
        title: item.client_name,
        description: plainDescription, // ✅ Only valid text
        price: item.disc_amt || item.selling_price || 0,
        image: item.image ? item.image : null,
      }
    })

    return res.status(200).json({
      success: true,
      data: formattedProducts,
    })
  } catch (err) {
    console.error('Testimonials Controller Error:', err)
    return res.status(500).json({ success: false })
  }
}
