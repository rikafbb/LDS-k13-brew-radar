WITH anchor AS (SELECT max(day) AS last FROM sale WHERE workspace_id=$dataset)
SELECT CASE WHEN substr(time,1,2)<'12' THEN 'Sebelum 12.00' ELSE 'Mulai 12.00' END AS slot,
  sum(CASE WHEN day>date(last,'-7 days') THEN quantity ELSE 0 END) AS terakhir,
  sum(CASE WHEN day<=date(last,'-7 days') THEN quantity ELSE 0 END) AS sebelumnya,
  sum(CASE WHEN day>date(last,'-7 days') THEN quantity ELSE -quantity END) AS selisih
FROM sale CROSS JOIN anchor WHERE workspace_id=$dataset AND ($store IS NULL OR store=$store)
  AND day>date(last,'-14 days') GROUP BY slot ORDER BY slot;
