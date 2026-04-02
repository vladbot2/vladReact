// Need to use the React-specific entry point to import createApi
import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react'
import {ICategoryResponse} from "@/types/ICategoryResponse";
import {BASE_URL} from "@/constants/urls";

export const categoryApi = createApi({
    reducerPath: 'categoryApi',
    tagTypes: ["Categories", "Category"],
    baseQuery: fetchBaseQuery({ baseUrl: BASE_URL + '/api/categories' }),
    endpoints: (builder) => ({
        getCategories: builder.query<ICategoryResponse[], void>({
            query:() => '',
            transformResponse: (response: {data: ICategoryResponse[]}) => response.data,
            providesTags: ["Categories"]
        }),
        createCategory: builder.mutation<void, FormData>({
            query:(formData) => ({
                url: "",
                method: 'POST',
                body: formData,
            }),
            invalidatesTags: ["Categories","Category"]
        }),
        deleteCategory: builder.mutation<void, string>({
            query: (id) => ({
                url: `/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: ["Categories", "Category"]
        })
    }),
})

export const {
    useGetCategoriesQuery,
    useCreateCategoryMutation,
    useDeleteCategoryMutation
} = categoryApi
