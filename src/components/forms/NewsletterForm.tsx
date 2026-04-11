"use client";

import React, { useState } from "react";
import { Formik, Form, Field, FormikHelpers } from "formik";
import * as Yup from "yup";
import { useTranslations } from "next-intl";

interface NewsletterValues {
  email: string;
}

export default function NewsletterForm() {
  const t = useTranslations("Footer");
  const [isSuccess, setIsSuccess] = useState(false);

  const validationSchema = Yup.object().shape({
    email: Yup.string()
      .trim()
      .email(t("validation.invalidEmail"))
      .required(t("validation.requiredEmail")),
  });

  const handleSubmit = async (
    values: NewsletterValues,
    { setSubmitting, resetForm }: FormikHelpers<NewsletterValues>
  ) => {
    // Simulate API call best practice
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      // console.log("Newsletter subscription:", values.email);
      setIsSuccess(true);
      resetForm();
      setTimeout(() => setIsSuccess(false), 3000);
    } catch (error) {
      console.error(error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-sm flex flex-col items-center lg:items-end">
      {/* Frame 2 overlay text in figma design */}
      <span className="text-white/20 text-xs mb-1 w-full text-start px-2 hidden md:block">
        Frame 2
      </span>

      <Formik
        initialValues={{ email: "" }}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
        validateOnBlur={true}
        validateOnChange={true}
      >
        {({ errors, touched, isSubmitting }) => (
          <Form className="relative w-full">
            <div className="relative w-[300px] h-12 bg-white rounded-md flex overflow-hidden border border-transparent focus-within:border-accent-gold transition-colors">
              <Field
                type="email"
                name="email"
                placeholder={t("emailPlaceholder")}
                className="w-full h-full bg-transparent text-primary-dark px-4 outline-none placeholder:text-gray-400"
              />
              <div className="p-1 h-full flex-shrink-0">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="h-full px-6 bg-[#3d2111] text-white text-sm font-medium rounded hover:bg-black transition-colors disabled:opacity-70"
                >
                  {isSubmitting ? "..." : t("subscribe")}
                </button>
              </div>
            </div>

            {/* Error Message Positioning */}
            {errors.email && touched.email ? (
              <div className="absolute top-full mt-1 start-1 text-red-400 text-xs text-start w-full">
                {errors.email}
              </div>
            ) : isSuccess ? (
              <div className="absolute top-full mt-1 start-1 text-green-400 text-xs text-start w-full transition-opacity">
                {t("successMessage")}
              </div>
            ) : null}
          </Form>
        )}
      </Formik>
    </div>
  );
}
