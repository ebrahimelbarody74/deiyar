import React, { useState, useCallback } from "react";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import InputField from "../../components/InputField/InputField";

import {
  useGetCitiesQuery,
  useGetCountriesQuery,
  useGetDistrictsQuery,
} from "../../features/home/homeStateApi";
import { useUpdatClientMutation } from "../../features/client/clientStateApi";
import showToast from "../../utils/showToast";

const UpdateClientForm = ({ data }) => {
  const [sameAsStore, setSameAsStore] = useState(false);
  const [tradeLicense, setTradeLicense] = useState(null); // For single PDF
  const [photos, setPhotos] = useState([]); // For multiple photos
  const [updateClient] = useUpdatClientMutation();
  const { data: countries = [] } = useGetCountriesQuery();
  const sendUpdate = useCallback(
    (logParams, setErrors) => {
      console.log(logParams);
      updateClient(logParams)
        .unwrap()
        .then((res) => {
          showToast("success", "Updated");
        })
        .catch((err) => {
          console.log(err);
          setErrors(err?.data?.errors);
          showToast("error", "Error");

          console.log(err);
        });
    },
    [updateClient]
  );

  const initialValues = {
    ...data,
  };

  const validationSchema = Yup.object({});

  const handleSubmit = (values, { setErrors }) => {
    console.log("Form Submitted", values);
    delete values.type;
    delete values.district;
    delete values.country;
    delete values.city;
    sendUpdate(values, setErrors);
  };

  return (
    <div className="mt-5 mx-auto p-2 md:p-6 bg-white">
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ values, setFieldValue, touched, errors }) => {
          const country = values.country;

          // استدعاء استعلام المدن باستخدام `country`
          const { data: cities = [] } = useGetCitiesQuery(
            { id: country },
            { skip: !country }
          );

          const { data: districts = [] } = useGetDistrictsQuery(
            { id: country },
            { skip: !country }
          );
          return (
            <Form>
              {/* General Information */}
              <h2 className="text-xl font-bold mb-6 text-[#027B76] w-full">
                General Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-4">
                <InputField
                  label="Full Name*"
                  name="name"
                  value={values.name}
                  onChange={(e) => setFieldValue("name", e.target.value)}
                  error={touched.name && !!errors.name}
                  helperText={touched.name && errors.name}
                  placeholder="Enter full name"
                />
                <InputField
                  label="Email *"
                  name="email"
                  value={values.email}
                  onChange={(e) => setFieldValue("email", e.target.value)}
                  error={touched.email && !!errors.email}
                  helperText={touched.email && errors.email}
                  type="email"
                  placeholder="Enter email"
                />
                <InputField
                  label="Country"
                  name="country"
                  isSelect
                  options={countries?.data}
                  placeholder="Select Store country"
                  value={values.country}
                  onChange={(value) => setFieldValue("country", value)}
                  error={touched.country && !!errors.country}
                  helperText={touched.country && errors.country}
                />
                <InputField
                  label="City"
                  name="city"
                  isSelect
                  options={cities?.data}
                  placeholder="Select Store city"
                  value={values.city}
                  onChange={(value) => setFieldValue("city", value)}
                  error={touched.city && !!errors.city}
                  helperText={touched.city && errors.city}
                />
                <InputField
                  label="District *"
                  name="district"
                  value={values.district}
                  onChange={(e) => setFieldValue("district", e.target.value)}
                  error={touched.district && !!errors.district}
                  helperText={touched.district && errors.district}
                  placeholder="Enter District "
                />
                <InputField
                  label="Number *"
                  name="phone"
                  isPhone
                  value={values.phone}
                  onChange={(e) => {
                    setFieldValue("phone", e);
                  }}
                  error={touched.phone && !!errors.phone}
                  helperText={touched.phone && errors.phone}
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary bg-[#20B486] border-[#20B486] hover:bg-[#20B486] hover-opacity-90 hover:border-[#20B486] text-white  w-full mt-12 md:w-auto mx-auto flex lg:px-32"
              >
                Update Profile Information
              </button>
            </Form>
          );
        }}
      </Formik>
    </div>
  );
};

export default UpdateClientForm;
