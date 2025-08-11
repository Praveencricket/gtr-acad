import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useParams } from "react-router-dom";
import courseCategories from "../data/courseCategories";
import ModulesAccordion from "../components/ModulesAccordion";
import couseImg1 from "../assets/course-img1.png";

import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";

import hpLogo from "../assets/hp.jpg";
import pwcLogo from "../assets/pwc.webp";
import samsungLogo from "../assets/samsung.jpg";
import teslaLogo from "../assets/Tesla.svg";
import cognizantLogo from "../assets/Cognizant.jpg";

const company = [
  { name: "hp", logo: hpLogo },
  { name: "pwc", logo: pwcLogo },
  { name: "samsung", logo: samsungLogo },
  { name: "tesla", logo: teslaLogo },
  { name: "cognizant", logo: cognizantLogo },
];

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/pagination";

import img1 from "../assets/test-thumbnail1.jpg";
import img2 from "../assets/test-thumbnail2.jpg";
import img3 from "../assets/test-thumbnail3.jpg";
import img4 from "../assets/test-thumbnail4.jpg";

import img5 from "../assets/test-thumbnail1.jpg";
import img6 from "../assets/test-thumbnail2.jpg";
import img7 from "../assets/test-thumbnail3.jpg";
import img8 from "../assets/test-thumbnail4.jpg";

const images = [img1, img2, img3, img4, img5, img6, img7, img8];

const CourseDetail = () => {
  const { slug } = useParams();

  const course = courseCategories
    .flatMap((c) => c.courses)
    .find((c) => c.slug === slug);

  const location = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  if (!course) return <div className="text-center p-10">Course Not Found</div>;

  return (
    <div className=" text-gray-800">
      {/* Header */}

      <div className="bg-blue-950 px-4 py-12">
        <div className="max-w-[1360px] bg-white rounded-2xl mx-auto px-6 py-8 flex flex-col lg:flex-row items-center gap-10">
          {/* Text Block */}
          <div className="flex-1 space-y-6 text-center lg:text-left order-1 lg:order-none">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
              {course.name}
            </h1>

            {/* Mobile Image */}
            <div className="block md:hidden">
              <img
                src={couseImg1}
                alt="Course"
                className="w-full max-w-[400px] mx-auto h-auto rounded-xl"
              />
            </div>

            <p className="text-gray-600 text-base md:text-lg">
              {course.description}
            </p>

            <div className="flex flex-wrap justify-center lg:justify-start gap-4 text-base md:text-xl font-medium">
              <span>⭐ {course.rating}</span>
              <span>{course.hours} hrs of content</span>
            </div>

            {/* Price */}
            <div className="text-center lg:text-left">
              <span className="text-2xl font-bold text-blue-800">
                ₹{course.price.toLocaleString()}
              </span>
              <span className="text-sm text-gray-400 line-through ml-2">
                ₹{course.oldPrice.toLocaleString()}
              </span>
            </div>

            <div className="pt-0 flex gap-4">
              <button className="w-1/2 sm:w-[12rem] px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 hover:scale-[1.03] transition smooth">
                Enroll Now
              </button>

              <button className="w-1/2 sm:w-[12rem] px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 hover:scale-[1.03] transition smooth">
                Download Brochure
              </button>
            </div>
          </div>

          {/* Desktop Image */}
          <div className="flex-1 justify-center hidden lg:flex">
            <img
              src={couseImg1}
              alt="Course"
              className="w-full max-w-[600px] h-auto rounded-xl"
            />
          </div>
        </div>
      </div>
      <div className="bg-[#ded8d3] w-full h-auto sm:h-[6rem] flex items-center">
        <div className="max-w-[1360px] mx-auto flex flex-col sm:flex-row gap-[6.5rem]">
          <div>
            <input
              type="text"
              placeholder="Full Name"
              className="w-[18rem] px-4 py-2 border border-gray-300 rounded-[2rem] focus:outline-none"
            />
          </div>

          <div>
            <PhoneInput
              country={"in"}
              enableSearch={true}
              containerStyle={{ width: "100%" }}
              inputStyle={{
                width: "18rem",
                padding: "1.2rem 2.8rem",
                border: "0px solid #d1d5db",
                borderRadius: "2rem",
              }}
              buttonStyle={{
                backgroundColor: "white",
                borderRight: "0.8px solid #d1d5db",
                borderRadius: "2rem 0 0 2rem",
              }}
              inputProps={{
                name: "phone",
                required: true,
                autoFocus: false,
              }}
            />
          </div>

          <div>
            <input
              type="email"
              placeholder="Email"
              className="w-[18rem] px-4 py-2 border border-gray-300 rounded-[2rem] focus:outline-none"
            />
          </div>
          <div className="flex justify-between">
            <button
              type="submit"
              className=" w-[12rem] bg-gradient-to-b from-blue-600 to-blue-800 text-white px-4 py-2 rounded-[2rem] shadow hover:shadow-xl"
            >
              Book a Free Demo
            </button>
          </div>
        </div>
      </div>

      <section className="max-w-[1360px] mx-auto px-4 py-12 flex flex-col md:flex-row justify-between gap-12">
        <div className="w-full lg:w-3/4">
          <h2 className="text-2xl font-semibold mb-4 text-blue-900">
            What you'll learn
          </h2>
          <ModulesAccordion modules={course.modulesData} />
        </div>

        <div className="w-full lg:w-1/4">
          <div className="bg-gradient-to-br from-blue-800 to-blue-950 text-white p-6 rounded-2xl shadow-md space-y-4">
            <h3 className="text-xl font-semibold uppercase">Online Training</h3>
            <h2 className="text-2xl md:text-3xl font-extrabold">
              {course.name}
            </h2>
            <p className="uppercase">
              Transition to IT | Upskill <br />
              Yourself | Secure Your Future
            </p>
            <p className="bg-gradient-to-b from-gray-200 to-gray-400 text-blue-800 inline-block px-4 py-1 font-semibold rounded-lg text-lg">
              100% Placement Assistance
            </p>
            <ul className="text-sm md:text-base space-y-2 pt-2 list-disc ml-4">
              <li>EMI Option Available</li>
              <li>Personalized Coaching</li>
              <li>24 Hours Mentor Support</li>
              <li>Get Certificate</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mt-8 px-4">
        <div className="max-w-[1360px] bg-white mx-auto py-6 px-4 sm:px-6 mb-12 rounded-2xl shadow-md flex flex-col md:flex-row justify-between items-center gap-6 md:gap-0">
          <div className="w-full md:w-auto text-center md:text-left">
            <h3 className="text-xl font-bold mb-4">
              We are <br className="hidden md:block" />
              widely accredited
            </h3>
          </div>

          <div className="flex flex-wrap justify-center md:justify-between items-center gap-6 md:gap-36">
            {company.map((compan) => (
              <img
                key={compan.name}
                src={compan.logo}
                alt={compan.name}
                className="h-10 w-auto object-contain"
              />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-blue-950 w-full py-12 px-4">
        <div className="max-w-[1360px] mx-auto">
          <h1 className="font-bold text-center text-2xl sm:text-3xl text-white mb-4">
            Student Video Testimonial
          </h1>

          <p className="text-gray-100 text-center text-base sm:text-lg max-w-3xl mx-auto">
            Watch heartfelt testimonials from our students, sharing their
            firsthand experiences and success stories about their transformative
            journeys at our institution.
          </p>

          <div className="w-full max-w-5xl mt-10 mx-auto">
            <Swiper
              modules={[Pagination, Navigation, Autoplay]}
              navigation
              pagination={{ clickable: true }}
              autoplay={{ delay: 2500 }}
              loop
              speed={1200}
              spaceBetween={20}
              slidesPerView={1}
              breakpoints={{
                640: {
                  slidesPerView: 2,
                },
                768: {
                  slidesPerView: 3,
                },
                1024: {
                  slidesPerView: 4,
                },
              }}
            >
              {images.map((src, index) => (
                <SwiperSlide key={index}>
                  <div className="w-full aspect-[9/16] overflow-hidden rounded-xl shadow-lg">
                    <img
                      src={src}
                      alt={`Testimonial ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CourseDetail;
