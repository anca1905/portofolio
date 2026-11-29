import React from "react";
import image_1 from "../images/image-1.jpg";
import image_2 from "../images/image-2.jpg";
import "aos/dist/aos.css";

const About = () => {
  return (
    <div
      data-aos="fade-up"
      data-aos-duration="1000"
      className="border-slate-200 dark:border-slate-800 border-b max-w-xs md:max-w-md lg:max-w-5xl mx-auto"
    >
      <h1 className="text-2xl text-center font-light my-3 tracking-wide text-slate-900 dark:text-white">
        About <span className="text-slate-500 dark:text-neutral-400">Me</span>
      </h1>
      <div className="grid lg:grid-cols-2 gap-8 mx-auto pb-10">
        <div>
          <img
            src={image_1}
            alt="About 1"
            className="rounded-md object-cover my-2 h-56 w-full shadow-md"
          />
        </div>
        <div className="flex justify-center items-center font-light tracking-tight text-sm md:text-base text-slate-700 dark:text-neutral-300">
          <p className="leading-relaxed">
            Hello, my name is{" "}
            <span className="text-orange-500 font-bold">Muh Arsyad Ramsi</span> (often called <span className="font-semibold text-slate-900 dark:text-white">Anca</span>).
            I am a passionate <span className="text-orange-500 font-bold">Fullstack Web Developer</span> and the <span className="text-orange-500 font-bold">Founder of Skillance.id</span>, based in Southeast Sulawesi.
            Currently in my final year studying Information Systems at <span className="font-semibold text-slate-900 dark:text-white">Universitas Sembilanbelas November Kolaka</span> (GPA 3.78),
            I specialize in the <span className="text-orange-500 font-bold">Laravel, PHP, Vue.js, and modern CSS</span> ecosystem.
            Through Skillance, I lead initiatives in designing, developing, and deploying robust software solutions for government agencies, private enterprises, and communities.
          </p>
        </div>
        <div className="flex justify-center items-center font-light tracking-tight text-sm md:text-base text-slate-700 dark:text-neutral-300">
          <p className="leading-relaxed">
            As an alumnus of the prestigious <span className="text-orange-500 font-bold">Pertukaran Mahasiswa Merdeka (PMM Batch 4) at Universitas Airlangga</span> and the DBS Foundation Coding Camp,
            I unite solid technical expertise with leadership, agile project management, and rapid problem-solving.
            Having shipped over <span className="text-orange-500 font-bold">10+ production-grade web systems</span>—ranging from local government public service portals to enterprise ERPs and regional cultural preservation platforms—I am dedicated to writing clean, maintainable code that creates lasting real-world value.
          </p>
        </div>
        <div>
          <img
            src={image_2}
            alt="About 2"
            className="rounded-md object-cover my-2 h-56 w-full shadow-md"
          />
        </div>
      </div>
    </div>
  );
};

export default About;
