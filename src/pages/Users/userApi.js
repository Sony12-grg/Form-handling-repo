import { createApi } from '@reduxjs/toolkit/query/react'
import { fetchBaseQuery } from '@reduxjs/toolkit/query/react'

export const userApi = createApi({
    reducerPath: 'userApi',
    baseQuery: fetchBaseQuery({
        baseUrl: 'https://jsonplaceholder.typicode.com'
    }),
    endpoints:(builder)=>({
        getUsers: builder.query({
            query: () => ({
                url: '/users',
                method: 'GET'
            })
        })
    })
});

export const { useGetUsersQuery } = userApi;
