import express from 'express'
import sql from 'mssql'
import db from '../config/database.js'

// pincode api

export const getPincodeDetails = async (req, res) => {
  try {
    const { pincode } = req.params

    const result = await db.executeQuery(
      `SELECT TOP 1 city_name, state_name 
       FROM sample_pincode_list 
       WHERE pincode = @pincode AND active = '0'`,
      [{ name: 'pincode', type: sql.VarChar, value: pincode }],
    )

    if (result.length > 0) {
      return res.json(result[0])
    } else {
      return res.status(404).json({ message: 'Invalid pincode' })
    }
  } catch (err) {
    console.error('Pincode Error:', err)
    return res.status(500).json({ message: 'Server error' })
  }
}

// Create order
// export const createOrder = async (req, res) => {
//   try {
//     const data = req.body
//     const {
//       billing,
//       shipping,
//       cartItems,
//       paymentMethod,
//       totalAmount,
//       referralCode,
//     } = data
//     const orderId = 'ORD' + Date.now()

//     // 1. Insert into bill_details (Order Summary - Only Once)
//     await db.executeNonQuery(
//       `INSERT INTO bill_details (
//         invoice_no, total_amount, customer_name, contact_no, email_id,
//         customer_address, city, state, country, pincode,
//         shipping_address, shipping_fullname, shipping_city, shipping_state,
//         shipping_country, shipping_zipcode, mode, status, created_on,
//         customer_gstno, referral_code, received_amount
//       ) VALUES (
//         @invoice_no, @total_amount, @customer_name, @contact_no, @email_id,
//         @customer_address, @city, @state, @country, @pincode,
//         @shipping_address, @shipping_fullname, @shipping_city, @shipping_state,
//         @shipping_country, @shipping_zipcode, @mode, 'Pending', GETDATE(),
//         @gst_no, @referral_code, @received_amount
//       )`,
//       [
//         { name: 'invoice_no', type: sql.NVarChar, value: orderId },
//         { name: 'total_amount', type: sql.Decimal(10, 2), value: totalAmount },
//         { name: 'customer_name', type: sql.NVarChar, value: billing.name },
//         { name: 'contact_no', type: sql.NVarChar, value: billing.phone },
//         { name: 'email_id', type: sql.NVarChar, value: billing.email },
//         {
//           name: 'customer_address',
//           type: sql.NVarChar,
//           value: billing.address,
//         },
//         { name: 'city', type: sql.NVarChar, value: billing.city },
//         { name: 'state', type: sql.NVarChar, value: billing.state },
//         { name: 'country', type: sql.NVarChar, value: billing.country },
//         { name: 'pincode', type: sql.NVarChar, value: billing.pincode },
//         // Shipping Details
//         { name: 'shipping_fullname', type: sql.NVarChar, value: shipping.name },
//         {
//           name: 'shipping_address',
//           type: sql.NVarChar,
//           value: shipping.address,
//         },
//         { name: 'shipping_city', type: sql.NVarChar, value: shipping.city },
//         { name: 'shipping_state', type: sql.NVarChar, value: shipping.state },
//         {
//           name: 'shipping_country',
//           type: sql.NVarChar,
//           value: shipping.country,
//         },
//         {
//           name: 'shipping_zipcode',
//           type: sql.NVarChar,
//           value: shipping.pincode,
//         },
//         { name: 'mode', type: sql.NVarChar, value: paymentMethod },
//         { name: 'gst_no', type: sql.NVarChar, value: billing.gst || '' },
//         {
//           name: 'referral_code',
//           type: sql.NVarChar,
//           value: referralCode || '',
//         },
//         {
//           name: 'received_amount',
//           type: sql.Decimal(10, 2),
//           value: totalAmount,
//         }, // Initially same as total
//       ],
//     )

//     // 2. Insert into ecommerce_orders (Individual Items - Loop)
//     const orderPromises = cartItems.map((item) => {
//       return db.executeNonQuery(
//         `INSERT INTO ecommerce_orders (
//           order_id, order_date, customer_name, customer_address,
//           city, state, country, pincode, contact_no, email_id,
//           gst_no, payment_mode, product_name, product_description,
//           product_id, qty, sale_price, total_price, created_on, final_amount
//         ) VALUES (
//           @order_id, GETDATE(), @customer_name, @customer_address,
//           @city, @state, @country, @pincode, @contact_no,
//           @email_id, @gst_no, @payment_mode, @product_name,
//           @product_description, @product_id, @qty, @sale_price,
//           @total_price, GETDATE(), @final_amount
//         )`,
//         [
//           { name: 'order_id', type: sql.NVarChar, value: orderId },
//           { name: 'customer_name', type: sql.NVarChar, value: billing.name },
//           {
//             name: 'customer_address',
//             type: sql.NVarChar,
//             value: billing.address,
//           },
//           { name: 'city', type: sql.NVarChar, value: billing.city },
//           { name: 'state', type: sql.NVarChar, value: billing.state },
//           { name: 'country', type: sql.NVarChar, value: billing.country },
//           { name: 'pincode', type: sql.NVarChar, value: billing.pincode },
//           { name: 'contact_no', type: sql.NVarChar, value: billing.phone },
//           { name: 'email_id', type: sql.NVarChar, value: billing.email },
//           { name: 'gst_no', type: sql.NVarChar, value: billing.gst || '' },
//           { name: 'payment_mode', type: sql.NVarChar, value: paymentMethod },
//           {
//             name: 'product_name',
//             type: sql.NVarChar,
//             value: item.product_name,
//           },
//           {
//             name: 'product_description',
//             type: sql.NVarChar,
//             value: item.product_description,
//           },
//           {
//             name: 'product_id',
//             type: sql.Int,
//             value: parseInt(item.product_id),
//           },
//           { name: 'qty', type: sql.NVarChar, value: item.quantity.toString() },
//           {
//             name: 'sale_price',
//             type: sql.Decimal(10, 2),
//             value: item.unit_price,
//           },
//           {
//             name: 'total_price',
//             type: sql.Decimal(10, 2),
//             value: item.unit_price * item.quantity,
//           },
//           {
//             name: 'final_amount',
//             type: sql.Decimal(10, 2),
//             value: item.unit_price * item.quantity,
//           },
//         ],
//       )
//     })

//     await Promise.all(orderPromises)

//     return res.json({
//       success: true,
//       orderId,
//       message: 'Order details and Bill summary saved successfully',
//     })
//   } catch (err) {
//     console.error('Order Error:', err)
//     return res
//       .status(500)
//       .json({ success: false, message: 'Order failed to save' })
//   }
// }

const generateInvoiceNo = async () => {
  const year = new Date().getFullYear()

  const result = await db.executeQuery(`
    SELECT TOP 1 invoice_no FROM bill_details WHERE invoice_no LIKE 'INV-${year}-%'
    ORDER BY invoice_no DESC
    `)

  let nextNumber = 1

  if (result.length > 0) {
    const lastInvoice = result[0].invoice_no
    const lastNumber = parseInt(lastInvoice.split('-')[2])
    nextNumber = lastNumber + 1
  }

  return `INV-${year}-${String(nextNumber).padStart(4, '0')}`
}

// ✅ CREATE ORDER + INVOICE
export const createOrder = async (req, res) => {
  try {
    const {
      billing,
      shipping,
      cartItems,
      paymentMethod,
      totalAmount,
      referralCode,
    } = req.body

    const orderId = 'ORD' + Date.now()
    const invoiceNo = await generateInvoiceNo()

    // 🔹 BILL TABLE (Invoice)
    await db.executeNonQuery(
      `INSERT INTO bill_details (
        invoice_no, total_amount, customer_name, contact_no, email_id, 
        customer_address, city, state, country, pincode, 
        shipping_address, shipping_fullname, shipping_city, shipping_state, 
        shipping_country, shipping_zipcode, mode, status, created_on, 
        customer_gstno, referral_code, received_amount
      ) VALUES (
        @invoice_no, @total_amount, @customer_name, @contact_no, @email_id, 
        @customer_address, @city, @state, @country, @pincode, 
        @shipping_address, @shipping_fullname, @shipping_city, @shipping_state, 
        @shipping_country, @shipping_zipcode, @mode, @status, GETDATE(), 
        @gst_no, @referral_code, @received_amount
      )`,
      [
        { name: 'invoice_no', type: sql.NVarChar, value: invoiceNo },
        { name: 'total_amount', type: sql.Decimal(10, 2), value: totalAmount },
        { name: 'customer_name', type: sql.NVarChar, value: billing.name },
        { name: 'contact_no', type: sql.NVarChar, value: billing.phone },
        { name: 'email_id', type: sql.NVarChar, value: billing.email },
        {
          name: 'customer_address',
          type: sql.NVarChar,
          value: billing.address,
        },
        { name: 'city', type: sql.NVarChar, value: billing.city },
        { name: 'state', type: sql.NVarChar, value: billing.state },
        { name: 'country', type: sql.NVarChar, value: billing.country },
        { name: 'pincode', type: sql.NVarChar, value: billing.pincode },

        { name: 'shipping_fullname', type: sql.NVarChar, value: shipping.name },
        {
          name: 'shipping_address',
          type: sql.NVarChar,
          value: shipping.address,
        },
        { name: 'shipping_city', type: sql.NVarChar, value: shipping.city },
        { name: 'shipping_state', type: sql.NVarChar, value: shipping.state },
        {
          name: 'shipping_country',
          type: sql.NVarChar,
          value: shipping.country,
        },
        {
          name: 'shipping_zipcode',
          type: sql.NVarChar,
          value: shipping.pincode,
        },

        { name: 'mode', type: sql.NVarChar, value: paymentMethod || 'cod' },
        { name: 'status', type: sql.NVarChar, value: 'Pending' },

        { name: 'gst_no', type: sql.NVarChar, value: billing.gst || '' },
        {
          name: 'referral_code',
          type: sql.NVarChar,
          value: referralCode || '',
        },
        {
          name: 'received_amount',
          type: sql.Decimal(10, 2),
          value: totalAmount,
        },
      ],
    )

    // 🔹 ORDER ITEMS
    const orderPromises = cartItems.map((item) => {
      return db.executeNonQuery(
        `INSERT INTO ecommerce_orders (
          order_id, order_date, customer_name, customer_address, 
          city, state, country, pincode, contact_no, email_id, 
          gst_no, payment_mode, product_name, product_description, 
          product_id, qty, sale_price, total_price, created_on, final_amount
        ) VALUES (
          @order_id, GETDATE(), @customer_name, @customer_address, 
          @city, @state, @country, @pincode, @contact_no, 
          @email_id, @gst_no, @payment_mode, @product_name, 
          @product_description, @product_id, @qty, @sale_price, 
          @total_price, GETDATE(), @final_amount
        )`,
        [
          { name: 'order_id', type: sql.NVarChar, value: orderId },
          { name: 'customer_name', type: sql.NVarChar, value: billing.name },
          {
            name: 'customer_address',
            type: sql.NVarChar,
            value: billing.address,
          },
          { name: 'city', type: sql.NVarChar, value: billing.city },
          { name: 'state', type: sql.NVarChar, value: billing.state },
          { name: 'country', type: sql.NVarChar, value: billing.country },
          { name: 'pincode', type: sql.NVarChar, value: billing.pincode },
          { name: 'contact_no', type: sql.NVarChar, value: billing.phone },
          { name: 'email_id', type: sql.NVarChar, value: billing.email },
          { name: 'gst_no', type: sql.NVarChar, value: billing.gst || '' },
          {
            name: 'payment_mode',
            type: sql.NVarChar,
            value: paymentMethod || 'cod',
          },
          {
            name: 'product_name',
            type: sql.NVarChar,
            value: item.product_name,
          },
          {
            name: 'product_description',
            type: sql.NVarChar,
            value: item.product_description || '',
          },
          {
            name: 'product_id',
            type: sql.Int,
            value: parseInt(item.product_id),
          },
          { name: 'qty', type: sql.NVarChar, value: item.quantity.toString() },
          {
            name: 'sale_price',
            type: sql.Decimal(10, 2),
            value: item.unit_price,
          },
          {
            name: 'total_price',
            type: sql.Decimal(10, 2),
            value: item.unit_price * item.quantity,
          },
          {
            name: 'final_amount',
            type: sql.Decimal(10, 2),
            value: item.unit_price * item.quantity,
          },
        ],
      )
    })

    await Promise.all(orderPromises)

    return res.json({
      success: true,
      orderId,
      invoiceNo,
    })
  } catch (err) {
    console.error(err)
    return res.status(500).json({ success: false })
  }
}
