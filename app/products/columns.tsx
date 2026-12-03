"use client"

import { type ColumnDef } from "@tanstack/react-table"
import { ArrowUpDown } from "lucide-react"

import { Button } from "@/components/ui/button"
import { type Product } from "@/lib/services/productApi"

import { type DataTableFeatures } from "./data-table-features"

export const NAME_KEYS = ["name", "title", "productName"]

function toLabel(key: string) {
  return key
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/_/g, " ")
    .replace(/^./, (c) => c.toUpperCase())
}

function toEntries(obj: Record<string, unknown>): string[] {
  return Object.entries(obj).map(([k, v]) => `${toLabel(k)}: ${toDisplay(v)}`)
}

function toDisplay(value: unknown): string | number {
  if (value === null || value === undefined || value === "") return "-"
  if (typeof value === "number" || typeof value === "string") return value
  if (typeof value === "boolean") return value ? "Yes" : "No"
  if (Array.isArray(value)) return value.map(toDisplay).join(", ") || "-"
  const obj = value as Record<string, unknown>
  if (obj.name || obj.title) return String(obj.name ?? obj.title)
  return toEntries(obj).join(", ")
}

function findImage(key: string, value: unknown): string | null {
  if (!/image|thumbnail|photo/i.test(key)) return null
  const first = Array.isArray(value) ? value[0] : value
  const url =
    first && typeof first === "object"
      ? (first as Record<string, unknown>).url
      : first
  return typeof url === "string" && /^(https?:\/\/|\/)/.test(url) ? url : null
}

export function buildColumns(
  products: Product[]
): ColumnDef<DataTableFeatures, Product>[] {
  const keys = Array.from(
    new Set(products.flatMap((p) => Object.keys(p)))
  ).filter((key) => key.toLowerCase() !== "uuid")

  return keys.map((key) => ({
    id: key,
    accessorFn: (row: Product) => toDisplay(row[key]),
    sortFn: "alphanumeric",
    filterFn: "includesString",
    header: ({ column }) => (
      <Button
        variant="ghost"
        className="-ml-2 text-xs font-semibold uppercase tracking-wide text-white hover:bg-white/10 hover:text-white"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        {toLabel(key)}
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
    cell: ({ row }) => {
      const value = row.original[key]
      const image = findImage(key, value)
      if (image) {
        // eslint-disable-next-line @next/next/no-img-element
        return <img src={image} alt="" className="h-12 w-12 rounded-md object-cover" />
      }
      if (/spec/i.test(key) && value && typeof value === "object") {
        return (
          <ul className="min-w-72 space-y-1 text-xs whitespace-normal">
            {toEntries(value as Record<string, unknown>).map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        )
      }
    const text = String(toDisplay(value))

      if (key === "description") {
        return (
          <div className="w-80 whitespace-normal" title={text}>
            <p className="line-clamp-3 text-sm leading-6 text-slate-600">
              {text}
            </p>
          </div>
        )
      }

      return (
        <div className="max-w-xs truncate" title={text}>
          {text}
        </div>
      )
    },
  }))
}