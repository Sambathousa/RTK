"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { useGetProductsQuery } from "@/lib/services/productApi"

import { buildColumns, NAME_KEYS } from "./products/columns"
import { DataTable } from "./products/data-table"

export default function ProductsPage() {
  const { data, isLoading, isError, refetch } = useGetProductsQuery()
  const products = React.useMemo(() => data ?? [], [data])
  const columns = React.useMemo(() => buildColumns(products), [products])
  const searchColumn = NAME_KEYS.find((key) => columns.some((c) => c.id === key))

  if (isLoading) return <p className="p-10 text-center">Loading products...</p>

  if (isError) {
    return (
      <div className="space-y-4 p-10 text-center">
        <p>Failed to load products.</p>
        <Button onClick={() => refetch()}>Try again</Button>
      </div>
    )
  }

  return (
    <main className="container mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold">Products ({products.length})</h1>
      <DataTable columns={columns} data={products} searchColumn={searchColumn} />
    </main>
  )
}
