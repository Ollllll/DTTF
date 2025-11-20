import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import course from "../../../lib/courses/1";
import Container from "../../../components/layout/container";
import Link from "next/link";
import Heading from "../../../components/typography/Heading";
import Card from "../../../components/Card";
import Image from "next/image";

export default function CourseContentPage() {
  let router = useRouter();
  let [lecture, setLecture] = useState(course[0].lectures[0]);

  React.useEffect(() => {
    if (router.isReady) {
      //@ts-ignore
      setLecture(course[router.query.slug[1]].lectures[router.query.slug[2]]);
    }
  }, [router.isReady, router]);
  return (
    <Container className="grid grid-cols-[1fr_4fr] gap-4">
      <div className="flex flex-col gap-4 mt-4">
        {course.map((chapter, chapterIdx) => (
          <div key={chapterIdx}>
            <p className="text-xl font-bold border-b-2 border-b-dtorange-600 block">
              {chapter.title}
            </p>
            <div className="flex flex-col gap-2">
              {chapter.lectures.map((lecture, lectureIdx) => (
                <Link
                  key={lectureIdx}
                  href={`/courses/content/1/${chapterIdx}/${lectureIdx}`}
                  className="p-2 bg-slate-800 rounded"
                >
                  {lecture.title}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4">
        <Heading type="h2" className="mb-0">
          {lecture.title}
        </Heading>
        <p className="ml-5 mb-4">{lecture.description}</p>
        <Card>
          {lecture.mediaType === "image" || (
            <img src={lecture.media} alt={lecture.description} />
          )}
        </Card>
        <div className="grid grid-cols-2 gap-4 mt-4">
          <Card>{lecture.notes}</Card>
          <Card className="flex flex-col gap-2">
            {lecture.tasks.map((task) => (
              <Card key={task} className="bg-slate-700">
                {task}
              </Card>
            ))}
          </Card>
        </div>
      </div>
    </Container>
  );
}
