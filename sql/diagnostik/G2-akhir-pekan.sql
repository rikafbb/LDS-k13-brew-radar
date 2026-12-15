WITH daily AS (
  SELECT day, sum(quantity) AS units FROM sale
  WHERE workspace_id=$dataset AND ($store IS NULL OR store=$store) GROUP BY day
)
SELECT CASE WHEN strftime('%w',day) IN ('0','6') THEN 'Akhir pekan' ELSE 'Hari kerja' END AS kelompok,
  count(*) AS hari_teramati, round(avg(units),2) AS rata_unit_per_hari
FROM daily GROUP BY kelompok ORDER BY kelompok;
