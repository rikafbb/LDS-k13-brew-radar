# Skema database

```mermaid
erDiagram
  workspace ||--o{ sale : contains
  workspace ||--o{ import_log : records
  workspace ||--o{ inbox_done : processes
  workspace {
    INTEGER id PK
    TEXT name UK
    TEXT currency
  }
  sale {
    INTEGER workspace_id PK,FK
    TEXT transaction_id PK
    TEXT day
    TEXT time
    INTEGER quantity
    TEXT store
    TEXT product
    TEXT category
    INTEGER price_minor
  }
  import_log {
    INTEGER id PK
    INTEGER workspace_id FK
    TEXT imported_at
    TEXT source
    INTEGER received
    INTEGER inserted
    INTEGER duplicates
    TEXT status
    TEXT detail
    TEXT evaluation
  }
  inbox_done {
    INTEGER workspace_id PK,FK
    TEXT digest PK
  }
```

SQL fisik ada di [schema.sql](schema.sql). Satu transaksi adalah satu baris produk. Nama cabang dan detail produk dipertahankan seperti dicatat saat transaksi. Harga integer menyatakan seperseratus unit mata uang. Satu proyek memakai satu mata uang. Proyek terpisah dapat memakai ID transaksi yang sama. Data transaksi dan log disimpan lokal.
