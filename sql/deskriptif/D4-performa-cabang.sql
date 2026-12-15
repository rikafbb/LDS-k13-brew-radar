SELECT store AS cabang, count(*) AS transaksi, sum(quantity) AS unit, sum(quantity*price_minor)/100.0 AS pendapatan
FROM sale WHERE workspace_id=$dataset GROUP BY store ORDER BY unit DESC;
