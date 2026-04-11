import db from '../config/database.js'
import sql from 'mssql'

export const insertWishlistItem = async (data) => {
  const query = `
    IF EXISTS (
      SELECT 1 FROM Wishlist 
      WHERE productid = @productid 
      AND (
        (userid = @userid AND @userid IS NOT NULL)
        OR 
        (ip_address = @ip_address AND computer_name = @computer_name)
      )
      AND status = 'active'
    )
    BEGIN
      SELECT 'EXISTS' AS result
    END
    ELSE
    BEGIN
      INSERT INTO Wishlist (
        userid,
        ip_address,
        computer_name,
        productid,
        product_desc_id,
        quantity,
        unit_price,
        total_price,
        final_amount,
        status,
        created_on
      )
      VALUES (
        @userid,
        @ip_address,
        @computer_name,
        @productid,
        @product_desc_id,
        @quantity,
        @unit_price,
        @total_price,
        @final_amount,
        'active',
        GETDATE()
      )

      SELECT 'INSERTED' AS result
    END
  `

  const params = [
    { name: 'userid', type: sql.NVarChar, value: data.userid || null },
    { name: 'ip_address', type: sql.NVarChar, value: data.ip_address },
    { name: 'computer_name', type: sql.NVarChar, value: data.computer_name },
    { name: 'productid', type: sql.Int, value: data.productid },
    { name: 'product_desc_id', type: sql.Int, value: data.product_desc_id },
    { name: 'quantity', type: sql.Int, value: data.quantity },
    { name: 'unit_price', type: sql.Decimal(10, 2), value: data.unit_price },
    { name: 'total_price', type: sql.Decimal(10, 2), value: data.total_price },
    {
      name: 'final_amount',
      type: sql.Decimal(10, 2),
      value: data.final_amount,
    },
  ]

  return await db.executeQuery(query, params) // ⚠️ CHANGE HERE
}

export const getWishlist = async (data) => {
  const query = `
    SELECT 
      w.id,
      w.productid,

      w.quantity AS wishlist_qty,

      -- ✅ FIXED: use qty instead of avl_qty
      ISNULL(CAST(pdd.qty AS INT), 0) AS quantity,

      ISNULL(pdd.sale_price, 0) AS sale_price,
      ISNULL(pdd.mrp_price, 0) AS mrp_price,

      p.item_name,
      p.subtitle,
      p.product_description,

      CONCAT('https://orozone.in/uatcms/', ISNULL(p.image1, '')) AS image1

    FROM Wishlist w

    LEFT JOIN products p 
      ON w.productid = p.productid

    LEFT JOIN product_detail_description pdd
      ON p.productid = pdd.product_id

    WHERE
    (
      (@userid IS NOT NULL AND w.userid = @userid)
      OR
      (@userid IS NULL AND w.ip_address = @ip_address AND w.computer_name = @computer_name)
    )

    AND w.productid IS NOT NULL
    AND ISNULL(w.status, '') != 'deleted'
  `

  const params = [
    { name: 'userid', type: sql.NVarChar, value: data.userid || null },
    { name: 'ip_address', type: sql.NVarChar, value: data.ip_address },
    { name: 'computer_name', type: sql.NVarChar, value: data.computer_name },
  ]

  return await db.executeQuery(query, params)
}

//Remove (soft delete)
export const removeWishlistItem = async (id) => {
  const query = `
    UPDATE Wishlist
    SET status = 'deleted'
    WHERE id = @id
  `

  return await db.executeNonQuery(query, [
    { name: 'id', type: sql.BigInt, value: id },
  ])
}
