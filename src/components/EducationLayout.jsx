import React, { useEffect } from "react";
import Education from "./Education";
import Aos from "aos";
import "aos/dist/aos.css";

const EducationLayout = (props) => {
  useEffect(() => {
    Aos.init({
      once: true,
    });
  }, []);

  return (
    <div>
      <div
        data-aos="fade-up"
        data-aos-duration="1500"
        data-aos-delay="100"
        className="border-slate-200 dark:border-slate-800 border-b max-w-xs md:max-w-md lg:max-w-5xl mx-auto pb-10"
      >
        <h1 className="text-2xl text-center font-light my-3 tracking-wide text-slate-900 dark:text-white">
          Education
        </h1>
        <div className="relative w-full md:w-1/2 border-l-2 border-slate-200 dark:border-slate-800 mx-auto lg:mx-72">

          {/* Universitas Sembilan Belas November Kolaka */}
          <Education
            title={"Universitas Sembilanbelas November Kolaka"}
            description2={"Bachelor of Information Systems (GPA: 3.78 / 4.00) | 2022 - Present"}
            description={
              "Final year student focusing on Software Engineering, Database Management, and Web Technologies. Actively developing and deploying production-grade enterprise systems and public service web applications."
            }
          />
          <div className="absolute top-5 -left-3 p-2 w-0.5 border-2 border-orange-400 rounded-full bg-slate-100 dark:bg-slate-800"></div>

          {/* Coding Camp DBS Foundation */}
          <div className="relative">
            <Education
              title={"DBS Foundation Coding Camp"}
              description2={"Software Development & Machine Learning | 2025"}
              description={
                "Completed intensive curriculum covering modern software engineering best practices, project management methodologies, and machine learning integration."
              }
            />
            <div className="absolute top-5 -left-3 p-2 w-0.5 border-2 border-orange-400 rounded-full bg-slate-100 dark:bg-slate-800"></div>
          </div>

          {/* Pertukaran Mahasiswa Universitas Airlangga */}
          <div className="relative">
            <Education
              title={"Universitas Airlangga (UNAIR)"}
              description2={"Student Exchange Program (PMM Batch 4) | 2024"}
              description={
                "Selected awardee for the National Merdeka Student Exchange Program. Completed coursework in Information Systems Project Management, IT Governance, and Advanced Web & Mobile Programming."
              }
            />
            <div className="absolute top-5 -left-3 p-2 w-0.5 border-2 border-orange-400 rounded-full bg-slate-100 dark:bg-slate-800"></div>
          </div>

          {/* SMK Negeri 03 Bombana */}
          <div className="relative">
            <Education
              title={"SMK Negeri 03 Bombana"}
              description2={"Computer & Network Engineering (TKJ) | 2019 - 2022"}
              description={
                "Built a solid technical foundation in network infrastructure, server administration, and programming logic, graduating with top competency in IT troubleshooting."
              }
            />
            <div className="absolute top-5 -left-3 p-2 w-0.5 border-2 border-orange-400 rounded-full bg-slate-100 dark:bg-slate-800"></div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default EducationLayout;
