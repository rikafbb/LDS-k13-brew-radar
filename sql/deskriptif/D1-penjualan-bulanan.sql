SELECT substr(day,1,7) AS bulan, count(*) AS transaksi, sum(quantity) AS unit, sum(quantity*price_minor)/100.0 AS pendapatan
FROM sale WHERE workspace_id=$dataset GROUP BY bulan ORDER BY bulan;
