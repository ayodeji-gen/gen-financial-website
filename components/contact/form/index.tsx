"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";

interface ContactFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  message: string;
}

const ContactForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>();

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));
      console.log("Form data:", data);

      setSubmitSuccess(true);
      reset();

      // Reset success message after 5 seconds
      setTimeout(() => setSubmitSuccess(false), 5000);
    } catch (error) {
      console.error("Error submitting form:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="bg-[#faf9f9] w-full px-6 lg:px-30 py-12 md:py-16 lg:py-24">
      <div className="max-w-[1440px] mx-auto">
        {/* Form Container */}
        <div className="bg-[#f1f1ef] rounded-[8px] p-6 md:p-12 lg:p-[92px] mb-12 md:mb-16">
          <form onSubmit={handleSubmit(onSubmit)} className="w-full">
            {/* Header */}
            <div className="flex flex-col gap-4 md:gap-6 mb-6 md:mb-8">
              <h2 className="font-opensauce-sans font-semibold text-[24px] md:text-[28px] lg:text-[32px] text-[#0a0d12] tracking-[-0.48px] md:tracking-[-0.56px] lg:tracking-[-0.64px]">
                Send Us a Message
              </h2>
              <p className="font-opensauce-sans text-[14px] md:text-[15px] lg:text-[16px] text-[#414651] tracking-[-0.28px] md:tracking-[-0.3px] lg:tracking-[-0.32px] max-w-[827px]">
                Please contact us with any questions, comments, or feedback, and
                we will get back to you as soon as possible
              </p>
            </div>

            {/* Success Message */}
            {submitSuccess && (
              <div className="mb-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded-md">
                Thank you! Your message has been sent successfully. We'll get
                back to you soon.
              </div>
            )}

            {/* Form Fields */}
            <div className="flex flex-col gap-5 md:gap-6 max-w-[833px]">
              {/* First Name */}
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="firstName"
                  className="font-opensauce-sans font-semibold text-[14px] md:text-[16px] text-[#0a0d12] tracking-[-0.28px] md:tracking-[-0.32px]"
                >
                  First Name
                </label>
                <input
                  id="firstName"
                  type="text"
                  {...register("firstName", {
                    required: "First name is required",
                    minLength: {
                      value: 2,
                      message: "First name must be at least 2 characters",
                    },
                  })}
                  placeholder="Enter First Name"
                  className="w-full bg-transparent border-0 border-b border-[#d5d7da] pb-3 pt-2 px-0 font-opensauce-sans text-[14px] md:text-[16px] text-[#0a0d12] placeholder:text-[#a4a7ae] tracking-[-0.28px] md:tracking-[-0.32px] focus:outline-none focus:border-[#0a0d12] transition-colors"
                />
                {errors.firstName && (
                  <span className="text-red-500 text-sm">
                    {errors.firstName.message}
                  </span>
                )}
              </div>

              {/* Last Name */}
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="lastName"
                  className="font-opensauce-sans font-semibold text-[14px] md:text-[16px] text-[#0a0d12] tracking-[-0.28px] md:tracking-[-0.32px]"
                >
                  Last Name
                </label>
                <input
                  id="lastName"
                  type="text"
                  {...register("lastName", {
                    required: "Last name is required",
                    minLength: {
                      value: 2,
                      message: "Last name must be at least 2 characters",
                    },
                  })}
                  placeholder="Enter Last Name"
                  className="w-full bg-transparent border-0 border-b border-[#d5d7da] pb-3 pt-2 px-0 font-opensauce-sans text-[14px] md:text-[16px] text-[#0a0d12] placeholder:text-[#a4a7ae] tracking-[-0.28px] md:tracking-[-0.32px] focus:outline-none focus:border-[#0a0d12] transition-colors"
                />
                {errors.lastName && (
                  <span className="text-red-500 text-sm">
                    {errors.lastName.message}
                  </span>
                )}
              </div>

              {/* Email */}
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="email"
                  className="font-opensauce-sans font-semibold text-[14px] md:text-[16px] text-[#0a0d12] tracking-[-0.28px] md:tracking-[-0.32px]"
                >
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: "Invalid email address",
                    },
                  })}
                  placeholder="youremail@address.com"
                  className="w-full bg-transparent border-0 border-b border-[#d5d7da] pb-3 pt-2 px-0 font-opensauce-sans text-[14px] md:text-[16px] text-[#0a0d12] placeholder:text-[#a4a7ae] tracking-[-0.28px] md:tracking-[-0.32px] focus:outline-none focus:border-[#0a0d12] transition-colors"
                />
                {errors.email && (
                  <span className="text-red-500 text-sm">
                    {errors.email.message}
                  </span>
                )}
              </div>

              {/* Phone */}
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="phone"
                  className="font-opensauce-sans font-semibold text-[14px] md:text-[16px] text-[#0a0d12] tracking-[-0.28px] md:tracking-[-0.32px]"
                >
                  Phone
                </label>
                <input
                  id="phone"
                  type="tel"
                  {...register("phone", {
                    required: "Phone number is required",
                    pattern: {
                      value: /^[\d\s\-\(\)]+$/,
                      message: "Invalid phone number",
                    },
                  })}
                  placeholder="000-000-0000"
                  className="w-full bg-transparent border-0 border-b border-[#d5d7da] pb-3 pt-2 px-0 font-opensauce-sans text-[14px] md:text-[16px] text-[#0a0d12] placeholder:text-[#a4a7ae] tracking-[-0.28px] md:tracking-[-0.32px] focus:outline-none focus:border-[#0a0d12] transition-colors"
                />
                {errors.phone && (
                  <span className="text-red-500 text-sm">
                    {errors.phone.message}
                  </span>
                )}
              </div>

              {/* Message */}
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="message"
                  className="font-opensauce-sans font-semibold text-[14px] md:text-[16px] text-[#0a0d12] tracking-[-0.28px] md:tracking-[-0.32px]"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  {...register("message", {
                    required: "Message is required",
                    minLength: {
                      value: 10,
                      message: "Message must be at least 10 characters",
                    },
                  })}
                  placeholder="Enter your message and details here"
                  rows={6}
                  className="w-full bg-transparent border-0 border-b border-[#d5d7da] pb-3 pt-2 px-0 font-opensauce-sans text-[14px] md:text-[16px] text-[#0a0d12] placeholder:text-[#a4a7ae] tracking-[-0.28px] md:tracking-[-0.32px] focus:outline-none focus:border-[#0a0d12] transition-colors resize-none"
                />
                {errors.message && (
                  <span className="text-red-500 text-sm">
                    {errors.message.message}
                  </span>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="bg-[#0a0d12] hover:bg-[#1a1d22] disabled:bg-[#a4a7ae] text-white font-opensauce-sans font-bold text-[14px] md:text-[16px] px-6 py-3 rounded-full transition-colors w-fit mt-2"
              >
                {isSubmitting ? "Sending..." : "Get In Touch"}
              </button>
            </div>
          </form>
        </div>

        {/* Address Section */}
        <div className="flex flex-col gap-3 md:gap-4">
          <h3 className="font-opensauce-sans font-semibold text-[20px] md:text-[22px] lg:text-[24px] text-[#0a0d12] tracking-[-0.4px] md:tracking-[-0.44px] lg:tracking-[-0.48px]">
            New York, NY
          </h3>
          <div className="flex flex-col gap-2 font-opensauce-sans text-[14px] md:text-[15px] lg:text-[16px] text-[#414651] tracking-[-0.28px] md:tracking-[-0.3px] lg:tracking-[-0.32px]">
            <p>276 5th Ave #704,</p>
            <p>10001</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
