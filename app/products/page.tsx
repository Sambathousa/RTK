"use client"

import * as React from "react"
import { useGetProductsQuery } from "@/lib/services/productApi"
import { buildColumns, NAME_KEYS } from "./columns"
import { DataTable } from "./data-table"

export default function ProductsPage() {
  const { data, isLoading, isError } = useGetProductsQuery()
  const products = React.useMemo(() => data ?? [], [data])
  const columns = React.useMemo(() => buildColumns(products), [products])
  const searchColumn = NAME_KEYS.find((key) => columns.some((c) => c.id === key))

  if (isLoading) return <p className="p-10">Loading...</p>
  if (isError) return <p className="p-10">Failed to load products.</p>

  return (
    <main className="container mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold">Products ({products.length})</h1>
      <DataTable columns={columns} data={products} searchColumn={searchColumn} />
    </main>
  )
}