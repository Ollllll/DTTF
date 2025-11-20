import { useRouter } from "next/router";
import React from "react";
import Card from "../../components/Card";
import Container from "../../components/layout/container";
import Heading from "../../components/typography/Heading";
import courses from "../../lib/courses";
import courseCategories from "../../lib/courseCategories";

export default function SingleCoursePage() {
  const router = useRouter();
  const { id } = router.query;

  const course = courses.find((course) => course.slug === id);

  if (!course) {
    return <div>Course not found</div>;
  }

  return (
    <>
      <div
        style={{
          backgroundImage: `url(${course.image})`,
        }}
        className="py-32 bg-slate-900 bg-cover bg-center bg-no-repeat p-36 bg-blend-darken bg-opacity-60"
      >
        <Container>
          <span
            className="ml-6 text-lg font-bold
          "
          >
            {
              courseCategories.find(
                (category) => category.slug === course.category,
              )?.title
            }
          </span>
          <Heading type="h1">{course.title}</Heading>
          <div className="flex flex-row gap-2 ml-2">
            <div className="bg-slate-700 rounded-full py-2 px-4">
              <b>Teacher: </b> {course.instructor.name}
            </div>
            <div className="bg-slate-700 rounded-full py-2 px-4">
              <b>Group-Size: </b> {course.groupSize}
            </div>
            <div className="bg-slate-700 rounded-full py-2 px-4">
              <b>Duration: </b> {course.duration}
            </div>
            <div className="bg-slate-700 rounded-full py-2 px-4">
              <b>Difficulty: </b> {course.level}
            </div>
          </div>
        </Container>
      </div>
      <Container className="mt-4">
        <Card className="mt-8">
          <Heading type="h2">About this course</Heading>
          <p className="ml-4">{course.description}</p>
        </Card>
        <div className="mt-4 grid grid-cols-2 gap-4">
          <Card>
            <Heading type="h2">What you will learn</Heading>
            <ul className="list-disc list-inside">
              {course.goals.map((goal) => (
                <Card className="bg-slate-700 p-4 mb-2" key={goal}>
                  &#10003; {goal}
                </Card>
              ))}
            </ul>
          </Card>
          <Card>
            <Heading type="h2">What you will do</Heading>
            <ul className="list-disc list-inside">
              {course.exercises.map((exercise) => (
                <Card className="bg-slate-700 p-4 mb-2" key={exercise}>
                  &#10003; {exercise}
                </Card>
              ))}
            </ul>
          </Card>
        </div>
      </Container>
    </>
  );
}
