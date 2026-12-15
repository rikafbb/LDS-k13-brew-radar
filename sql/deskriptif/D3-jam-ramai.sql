SELECT strftime('%w',day) AS hari, substr(time,1,2) AS jam, count(*) AS transaksi
FROM sale WHERE workspace_id=$dataset AND ($store IS NULL OR store=$store)
GROUP BY hari,jam ORDER BY hari,jam;
