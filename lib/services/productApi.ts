import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"

export type Product = Record<string, unknown>

type ProductPage = {
  content: Product[]
  last: boolean
}

export const productApi = createApi({
  reducerPath: "productApi",
  baseQuery: fetchBaseQuery({ baseUrl: "https://ishop.cheat.casa/api/v1" }),
  tagTypes: ["Product"],
  endpoints: (builder) => ({
    getProducts: builder.query<Product[], void>({
      // ទាញម្តងមួយទំព័រ រហូតដល់ទំព័រចុងក្រោយ
      queryFn: async (_arg, _api, _extraOptions, fetchWithBQ) => {
        const all: Product[] = []
        let page = 0

        while (true) {
          const result = await fetchWithBQ(`/products?page=${page}&size=100`)
          if (result.error) return { error: result.error }

          const body = result.data as ProductPage
          all.push(...body.content)

          if (body.last || body.content.length === 0) break
          page++
        }

        return { data: all }
      },
      providesTags: ["Product"],
    }),
  }),
})

export const { useGetProductsQuery } = productApi