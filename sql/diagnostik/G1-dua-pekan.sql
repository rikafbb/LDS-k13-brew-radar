WITH anchor AS (SELECT max(day) AS last FROM sale WHERE workspace_id=$dataset)
SELECT category AS kategori,
  sum(CASE WHEN day>date(last,'-7 days') THEN quantity ELSE 0 END) AS terakhir,
  sum(CASE WHEN day<=date(last,'-7 days') THEN quantity ELSE 0 END) AS sebelumnya,
  sum(CASE WHEN day>date(last,'-7 days') THEN quantity ELSE -quantity END) AS selisih
FROM sale CROSS JOIN anchor WHERE workspace_id=$dataset AND ($store IS NULL OR store=$store)
  AND day>date(last,'-14 days') GROUP BY category ORDER BY abs(selisih) DESC;
