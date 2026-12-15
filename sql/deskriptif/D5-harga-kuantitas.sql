SELECT category AS kategori, round(avg(price_minor)/100.0,2) AS rata_harga, min(price_minor)/100.0 AS harga_min,
  max(price_minor)/100.0 AS harga_maks, round(avg(quantity),2) AS rata_unit_per_baris
FROM sale WHERE workspace_id=$dataset AND ($store IS NULL OR store=$store)
GROUP BY category ORDER BY category;
