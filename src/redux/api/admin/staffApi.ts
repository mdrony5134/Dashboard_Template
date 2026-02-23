import baseApi from "../baseApi";

const staffApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    createStaff: builder.mutation({
      query: (data) => ({
        url: `/users/create-staff`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["staff"],
    }),
    getStaff: builder.query({
      query: ({ page, limit, role }) => ({
        url: `/users?page=${page}&limit=${limit}&role=${role}`,
        method: "GET",
      }),
      providesTags: ["staff"],
    }),
    updateStaff: builder.mutation({
      query: ({ id, data }) => ({
        url: `/users/update-user/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["staff"],
    }),
    deleteStaff: builder.mutation({
      query: (id ) => ({
        url: `/users/delete-user/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["staff"],
    }),
  }),
});

export const {
  useCreateStaffMutation,
  useGetStaffQuery,
  useUpdateStaffMutation,
  useDeleteStaffMutation,
} = staffApi;
