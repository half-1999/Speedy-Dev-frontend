import BuyCourseButton from "@/components/BuyCourseButton";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useGetCourseDetailWithStatusQuery } from "@/features/api/purchaseApi";
import {
  BadgeInfo,
  ChartColumnStacked,
  IndianRupee,
  Lock,
  LockKeyhole,
  PlayCircle,
  Users,
} from "lucide-react";
import React, { useState, useEffect } from "react";
import ReactPlayer from "react-player";
import { useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";

const CourseDetail = () => {
  const params = useParams();
  const { user } = useSelector((store) => store.auth);
  console.log(user);
  const courseId = params.courseId;
  const navigate = useNavigate();
  const {
    data,
    isLoading,
    isError,
    refetch = 5000,
  } = useGetCourseDetailWithStatusQuery(courseId);

  const [selectedLecture, setSelectedLecture] = useState(null);

  useEffect(() => {
    if (data && data.course && data.course.lectures) {
      setSelectedLecture(data.course.lectures[0]);
    }
  }, [data]);

  if (isLoading) return <h1>Loading...</h1>;
  if (isError) return <h>Failed to load course details</h>;

  const { course, purchased } = data;

  const handleContinueCourse = () => {
    if (purchased) {
      navigate(`/course-progress/${courseId}`);
    }
  };

  // Filter lectures based on `isPreviewFree`
  const lockableLectures = course?.lectures.filter(
    (lecture) => !lecture.isPreviewFree
  );
  const freeLectures = course?.lectures.filter(
    (lecture) => lecture.isPreviewFree
  );

  const handleLectureClick = (lecture) => {
    if (lecture?.videoUrl) {
      setSelectedLecture(lecture);
    }
  };
  return (
    <div className='space-y-5 p-5'>
      <div className='bg-[#2D2F31] text-white rounded-xl'>
        <div className='max-w-7xl mx-auto py-8 px-4 md:px-8 flex flex-col gap-2'>
          <h1 className='font-bold text-2xl md:text-3xl'>
            {course?.courseTitle}
          </h1>
          <p className='text-base md:text-md'>{course?.subTitle}</p>
          <p>
            Created By{" "}
            <span className='text-[#C0C4FC] underline italic'>
              {course?.creator.name}
            </span>
          </p>
          <div className='flex gap-2 text-sm'>
            <BadgeInfo size={16} />
            <p>Last Updated : {course?.createdAt.split("T")[0]}</p>
          </div>
          <span className='flex gap-2 text-sm'>
            <Users size={16} />{" "}
            <p>Students Enrolled : {course?.enrolledStudents.length + 100}</p>
          </span>
        </div>
      </div>
      <div className='max-w-7xl mx-auto my-5 px-4 md:px-8 flex flex-col lg:flex-row justify-between gap-10'>
        {/* Left side: Locked lectures */}
        <div className='w-full lg:w-1/2 space-y-3'>
          <span className='flex gap-2'>
            <ChartColumnStacked />{" "}
            <p
              className='text-sm font-semibold mt-1'
              dangerouslySetInnerHTML={{ __html: course?.category }}
            />
          </span>
          <span className='flex gap-2 '>
            <IndianRupee className='' />{" "}
            <p
              className='text-md font-semibold'
              dangerouslySetInnerHTML={{ __html: course?.coursePrice }}
            />
          </span>
          <h1 className='font-bold text-xl md:text-2xl'>Description</h1>
          <p
            className='text-sm'
            dangerouslySetInnerHTML={{ __html: course?.description }}
          />

          <Card>
            <CardHeader>
              <CardTitle>Course Content</CardTitle>
              <CardDescription>
                {course?.lectures.length} Lectures
              </CardDescription>
            </CardHeader>
            <CardContent>
              {course?.lectures.map((lecture, idx) => (
                <div
                  key={idx}
                  className='flex items-center gap-3 text-sm cursor-pointer'
                  onClick={() => handleLectureClick(lecture)}
                >
                  <span>
                    {!lecture?.isPreviewFree || !lecture?.videoUrl ? (
                      <LockKeyhole size={14} />
                    ) : (
                      <PlayCircle size={14} />
                    )}
                  </span>
                  <p>{lecture.lectureTitle}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Right side: Selected lecture content */}
        {user.role !== "instructor" && (
          <div className='w-full lg:w-1/3'>
            <Card>
              <CardContent className='p-4 flex flex-col'>
                <div className='w-full aspect-video mb-4'>
                  {selectedLecture?.videoUrl ? (
                    <ReactPlayer
                      width='100%'
                      height={"100%"}
                      url={selectedLecture?.videoUrl}
                      controls={true}
                    />
                  ) : (
                    <img
                      src='https://i.gifer.com/origin/38/38106cdcf889517d7bfcf2a45d038f25.gif'
                      className='w-full h-full object-contain rounded-xl'
                      alt='lecture-video'
                    />
                  )}
                </div>
                <h1 className='text-sm md:text-lg font-semibold'>
                  {selectedLecture?.lectureTitle}
                </h1>
              </CardContent>
              <CardFooter className='flex justify-center p-2'>
                {purchased ? (
                  <Button onClick={handleContinueCourse} className='w-full'>
                    Continue Course
                  </Button>
                ) : (
                  <BuyCourseButton
                    courseId={courseId}
                    refetchCourse={refetch}
                  />
                )}
              </CardFooter>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default CourseDetail;
