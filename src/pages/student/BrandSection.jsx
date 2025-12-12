import { Rocket, GraduationCap, Laptop } from "lucide-react"; // Importing Lucide Icons
import { Button } from "@/components/ui/button";
import React from "react";

const BrandSection = () => {
  return (
    <div className='py-24 px-4 bg-gray-100 dark:bg-gray-800'>
      <div className='max-w-6xl mx-auto text-center'>
        <h2 className='text-3xl font-bold text-gray-900 dark:text-gray-100 mb-8'>
          Why Choose Speedy Devs?
        </h2>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12'>
          {/* First Brand Feature */}
          <div className='bg-white dark:bg-gray-900 p-8 rounded-lg shadow-lg text-center'>
            <Rocket className='text-4xl text-blue-600 dark:text-blue-500 mb-4' />
            <h3 className='text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2'>
              Fast Learning Journey
            </h3>
            <p className='text-gray-600 dark:text-gray-400 mb-4'>
              Start building your coding skills today with our fast-track
              courses.
            </p>
            <Button
              className='bg-blue-600 dark:bg-blue-700 text-white px-6 py-3 rounded-full hover:bg-blue-700 dark:hover:bg-blue-800'
              // onClick={() => (window.location.href = "/course/search")}
            >
              Start Now
            </Button>
          </div>

          {/* Second Brand Feature */}
          <div className='bg-white dark:bg-gray-900 p-8 rounded-lg shadow-lg text-center'>
            <GraduationCap className='text-4xl text-blue-600 dark:text-blue-500 mb-4' />
            <h3 className='text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2'>
              Expert-Led Courses
            </h3>
            <p className='text-gray-600 dark:text-gray-400 mb-4'>
              Learn from industry experts and become job-ready in no time.
            </p>
            <Button
              className='bg-blue-600 dark:bg-blue-700 text-white px-6 py-3 rounded-full hover:bg-blue-700 dark:hover:bg-blue-800'
              // onClick={() => (window.location.href = "/course/search")}
            >
              Explore Courses
            </Button>
          </div>

          {/* Third Brand Feature */}
          <div className='bg-white dark:bg-gray-900 p-8 rounded-lg shadow-lg text-center'>
            <Laptop className='text-4xl text-blue-600 dark:text-blue-500 mb-4' />
            <h3 className='text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2'>
              Hands-On Practice
            </h3>
            <p className='text-gray-600 dark:text-gray-400 mb-4'>
              Work on real-world projects and gain practical experience.
            </p>
            <Button
              className='bg-blue-600 dark:bg-blue-700 text-white px-6 py-3 rounded-full hover:bg-blue-700 dark:hover:bg-blue-800'
              // onClick={() => (window.location.href = "/course/search")}
            >
              Get Started
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrandSection;
