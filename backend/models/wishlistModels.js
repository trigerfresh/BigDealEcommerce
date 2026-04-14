import db from '../config/database.js'
import sql from 'mssql'

export const insertWishlistItem = async (data) => {
  const query = `
IF EXISTS (
  SELECT 1 FROM Wishlist 
  WHERE productid = @productid 
  AND userid = @userid
  AND status = 'active'
)
BEGIN
  SELECT 'EXISTS' AS result
END
ELSE
BEGIN
  INSERT INTO Wishlist (
    userid,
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

  return await db.executeQuery(query, [
    { name: 'userid', type: sql.Int, value: data.userid || null },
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
  ])
}

export const getWishlist = async (data) => {
  const query = `
    SELECT 
      w.id,
      w.productid,
      w.quantity AS wishlist_qty,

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
      w.userid = @userid
      AND w.productid IS NOT NULL
      AND ISNULL(w.status, '') != 'deleted'
  `

  return await db.executeQuery(query, [
    { name: 'userid', type: sql.NVarChar, value: data.userid },
  ])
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
