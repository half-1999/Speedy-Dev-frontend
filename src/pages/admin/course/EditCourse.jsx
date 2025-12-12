import { Button } from "@/components/ui/button";
import React from "react";
import { Link } from "react-router-dom";
import CourseTab from "./CourseTab";
import { ArrowLeft } from "lucide-react";

const EditCourse = () => {
  return (
    <div className='flex-1'>
      <div className='flex items-center justify-between mb-5'>
        <div className='flex items-center gap-2'>
          <Link to={`/admin/course`}>
            <Button size='icon' variant='outline' className='rounded-full'>
              <ArrowLeft size={16} />
            </Button>
          </Link>
          <h1 className='font-bold text-xl'>
            Add detail information regarding course
          </h1>
        </div>
        <Link to='lecture'>
          <Button className='hover:text-blue-600' variant='link'>
            Go to lectures page
          </Button>
        </Link>
      </div>
      <CourseTab />
    </div>
  );
};

export default EditCourse;
