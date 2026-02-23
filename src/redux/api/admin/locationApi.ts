import baseApi from "../baseApi";

const locationApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    createLocation: builder.mutation({
      query: (data) => ({
        url: `/country-locations`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["location"],
    }),
    getLocation: builder.query({
      query: ({ page, limit, role }) => ({
        url: `/country-locations?page=${page}&limit=${limit}&role=${role}`,
        method: "GET",
      }),
      providesTags: ["location"],
    }),
    updateLocation: builder.mutation({
      query: ({ id, data }) => ({
        url: `/country-locations/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["location"],
    }),
    deleteLocation: builder.mutation({
      query: (id) => ({
        url: `/country-locations/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["location"],
    }),
    uploadMultipleImages: builder.mutation({
      query: (data) => ({
        url: `/uploader/uplaod-multiple`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["location"],
    }),
    uploadSingleFile: builder.mutation({
      query: (data) => ({
        url: `/uploader/uplaod-single`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["location"],
    }),
  }),
});

export const {
  useCreateLocationMutation,
  useGetLocationQuery,
  useUpdateLocationMutation,
  useDeleteLocationMutation,
  useUploadMultipleImagesMutation,
  useUploadSingleFileMutation,
} = locationApi;
