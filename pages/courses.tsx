import Image from "next/image";
import Link from "next/link";
import Button from "../components/form/Button";
import Container from "../components/layout/container";
import Heading from "../components/typography/Heading";
import courses from "../lib/courses";

export default function coursesPage() {
  return (
    <Container className="mt-4">
      <Heading type="h1">Course Overview</Heading>
      <div className="flex flex-col gap-4">
        {courses.map((course) => (
          <div
            key={course.id}
            className="bg-slate-800 rounded-lg flex flex-row gap-4 items-center"
          >
            <img
              alt=""
              src={course.image}
              className="rounded-lg h-48 w-48 object-cover"
            />
            <div className="flex-1 pr-8">
              <Heading type="h2">{course.title}</Heading>
              <div className="mt-4 flex justify-between">
                <div className="flex flex-row gap-2">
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
                <Link
                  href={`/courses/${course.slug}`}
                  as={`/courses/${course.slug}`}
                >
                  <Button>View Details</Button>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Container>
  );
}
