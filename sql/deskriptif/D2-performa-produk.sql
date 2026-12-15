SELECT product AS produk, sum(quantity) AS unit, sum(quantity*price_minor)/100.0 AS pendapatan
FROM sale WHERE workspace_id=$dataset AND ($store IS NULL OR store=$store)
GROUP BY product ORDER BY unit DESC, produk;
