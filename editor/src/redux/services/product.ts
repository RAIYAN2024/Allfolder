import { api } from "@/redux/services/api";
export const productApi = api.injectEndpoints({
  endpoints: (build) => ({
    getProducts: build.query<any[], void>({
      query: () => "/products",
    }),
  }),
});
export const { useGetProductsQuery } = productApi;
