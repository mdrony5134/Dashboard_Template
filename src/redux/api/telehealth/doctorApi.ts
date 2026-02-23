import baseApi from "../baseApi";

const doctorApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getDoctors: builder.query({
      query: ({ page, limit, searchTerm, status, speciality }) => {
        const params = new URLSearchParams();

        // required params
        params.append("page", page);
        params.append("limit", limit);

        // optional params (only if provided)
        if (searchTerm) params.append("searchTerm", searchTerm);
        if (status) params.append("status", status);
        if (speciality) params.append("speciality", speciality);

        return {
          url: `/doctor/doctors?${params.toString()}`,
          method: "GET",
        };
      },
      providesTags: ["doctor"],
    }),
    getSingleDoctor: builder.query({
      query: (userId) => ({
        url: `/auth/doctor/details/${userId}`,
        method: "GET",
      }),
      providesTags: ["doctor"],
    }),
    approvedDoctor: builder.mutation({
      query: (data) => ({
        url: `/doctor/doctor-action`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["doctor"],
    }),
  }),
});

export const {
  useGetDoctorsQuery,
  useGetSingleDoctorQuery,
  useApprovedDoctorMutation,
} = doctorApi;
