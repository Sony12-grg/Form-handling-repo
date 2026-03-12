
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

export const languageApi = createApi({
    reducerPath: 'languageApi',
    baseQuery: fetchBaseQuery({
        baseUrl: 'https://ai-text-to-image-generator-flux-free-api.p.rapidapi.com/aaaaaaaaaaaaaaaaaiimagegenerator',
        headers: {
            'x-rapidapi-key': '6341333721mshb64b9b21e5ba634p1c5393jsnb307a0e6f445',
        }
    }),
    endpoints: (builder) => ({
        converter: builder.mutation({
            query:(data) => ({
                url:'/quick.php',
                body:data,
                method: 'POST',
            })
        })

    }),

});

export const { useConverterMutation } = languageApi;

