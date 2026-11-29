import React, { useEffect } from "react";
import projectMaxcell from "../images/portofolio/maxcell.png"; // Ganti nama file 6.png jadi maxcell.png
import projectSiap from "../images/portofolio/siap-konkep.png"; // Ganti nama file 7.png jadi siap-konkep.png
import projectSimadun from "../images/portofolio/simadun.png";
import projectAquiris from "../images/portofolio/aquiris.png";
import projectLaporBombana from "../images/portofolio/lapor-bombana.png";
import projectPortalDJL from "../images/portofolio/portal-djl.png";
import projectSistemPakarKGB from "../images/portofolio/sistem-pakar-kgb.png";
import projectKlinikGigi from "../images/portofolio/klinik-gigi.png";
import projectKamusMoronene from "../images/portofolio/kamus-moronene.png";
import projectCahayaTani from "../images/portofolio/cahaya-tani-poleang.png";
import projectSMPN2Tanggetada from "../images/portofolio/smpn2-tanggetada.png";
import portofolio from "../images/portofolio/portofolio.png";
import javalearn from "../images/portofolio/javalearn.png";
import absensi from "../images/portofolio/absensi.png";
import Card from "./Card";
import { TiHtml5 } from "react-icons/ti";
import { RiTailwindCssFill } from "react-icons/ri";
import { SiJavascript, SiCodeigniter } from "react-icons/si";
import { FaReact, FaPhp, FaBootstrap, FaLaravel, FaJs, FaCss3Alt } from "react-icons/fa";
// import { FaPhp } from "react-icons/fa";
import { GrMysql } from "react-icons/gr";
// import { FaBootstrap, FaLaravel, FaJs } from "react-icons/fa";
import Aos from "aos";
import "aos/dist/aos.css";

const Portfolio = () => {
  useEffect(() => {
    Aos.init({
      once: true,
    });
  });
  return (
    <div
      data-aos="fade-up"
      data-aos-duration="2000"
      className="border-slate-200 dark:border-slate-800 border-b max-w-xs md:max-w-md lg:max-w-5xl mx-auto pb-10"
    >
      <h1 className="text-2xl text-center font-light my-4 tracking-wide text-slate-900 dark:text-white">
        Portfolio
      </h1>
      <div className="flex flex-wrap md:gap-5">
        {/* PROJECT 1: MAXCELL */}
        <Card
          img={projectMaxcell}
          title={"Maxcell Depo Teknik & Bangunan"}
          description={
            "Website maintenance and feature optimization for Maxcell during internship at Techno's Studio Kendari. Tasks included bug fixing, improving Product Detail UI, optimizing search performance, and refactoring navbar/footer responsiveness."
          }
          // Tech Stack (Disesuaikan dengan maintenance frontend/backend)
          icon={<FaLaravel className="text-red-600 text-2xl" />}
          icon_2={<FaBootstrap className="text-purple-600 text-2xl" />}
          icon_3={<GrMysql className="text-blue-500 text-2xl" />}
          icon_4={<FaPhp className="text-indigo-500 text-2xl" />}
          classnameIconB={"hidden"}
          link={"https://www.maxcell.co.id/"}
        // link_github={"#"} // Private Repo (Company Project)
        />

        {/* PROJECT 2: SIAP KONKEP */}
        <Card
          img={projectSiap}
          title={"SIAP KONKEP (E-Gov)"}
          description={
            "Developed core modules for the Government Employee Attendance System. Created complex forms for Employee History (Rank, Family, Awards) and implemented Excel Data Export features for competency analysis."
          }
          // Tech Stack (Biasanya Pemda pakai PHP/Laravel/CI + Bootstrap)
          icon={<SiCodeigniter  className="text-red-600 text-2xl" />}
          icon_2={<FaBootstrap className="text-purple-600 text-2xl" />}
          icon_3={<GrMysql className="text-blue-500 text-2xl" />}
          icon_4={<FaPhp className="text-indigo-500 text-2xl" />}
          classnameIconB={"hidden"}
          link={"https://siap.konkepkab.go.id/"}
        // link_github={"#"}
        />

        {/* PROJECT 3: SIMADUN KONASARA */}
        <Card
          img={projectSimadun}
          title={"SIMADUN KONASARA"}
          description={
            "Designed and built the Landing Page for the Population Administration Management System. Focused on creating a clean, informative, and responsive interface for public access."
          }
          // Tech Stack (Landing Page focus)
          icon={<FaLaravel className="text-red-500 text-2xl" />}
          icon_2={<FaBootstrap className="text-purple-600 text-2xl" />}
          icon_3={<FaJs className="text-yellow-400 text-2xl" />}
          icon_4={<FaReact className="text-blue-400 text-2xl" />} // Asumsi pakai React/Basic
          classnameIconB={"hidden"}
          link={"https://simadun-konasara.projectkoding.com/"}
        // link_github={"#"}
        />

        {/* PROJECT 4: AQUIRIS PRINT */}
        <Card
          img={projectAquiris}
          title={"Aquiris Print"}
          description={
            "Developed a digital printing and acrylic rental web platform. Features online document ordering, file uploads, real-time order tracking, and print service management."
          }
          icon={<TiHtml5 className="text-orange-500 text-2xl" />}
          icon_2={<FaCss3Alt className="text-blue-500 text-2xl" />}
          icon_3={<FaJs className="text-yellow-400 text-2xl" />}
          icon_4={<FaPhp className="text-indigo-500 text-2xl" />}
          icon_5={<GrMysql className="text-blue-500 text-2xl" />}
          link={"https://aquiris.skillance.cloud/"}
        />

        {/* PROJECT 5: LAPOR BOMBANA */}
        <Card
          img={projectLaporBombana}
          title={"LAPOR Bombana (E-Gov)"}
          description={
            "Developed a public aspiration and grievance reporting web system for the Bombana Regency Government. Features report submission, geolocation checks, and district statistics dashboard."
          }
          icon={<TiHtml5 className="text-orange-500 text-2xl" />}
          icon_2={<FaBootstrap className="text-purple-600 text-2xl" />}
          icon_3={<FaJs className="text-yellow-400 text-2xl" />}
          icon_4={<FaPhp className="text-indigo-500 text-2xl" />}
          icon_5={<GrMysql className="text-blue-500 text-2xl" />}
          link={"https://lptbombana.skillance.cloud/"}
          link_github={
            "https://github.com/anca1905/Layanan-Aspirasi-dan-Pengaduan-Online-Rakyat"
          }
        />

        {/* PROJECT 6: SISTEM ABSENSI PT DJL */}
        <Card
          img={projectPortalDJL}
          title={"Sistem Absensi PT DJL"}
          description={
            "Enterprise employee attendance and payroll management system for PT Damai Jaya Lestari. Features QR Code scanner, WhatsApp bot integration, and multi-role administrative dashboards."
          }
          icon={<TiHtml5 className="text-orange-500 text-2xl" />}
          icon_2={<FaBootstrap className="text-purple-600 text-2xl" />}
          icon_3={<FaJs className="text-yellow-400 text-2xl" />}
          icon_4={<FaPhp className="text-indigo-500 text-2xl" />}
          icon_5={<GrMysql className="text-blue-500 text-2xl" />}
          link={"https://portal-djl.skillance.cloud/"}
          link_github={
            "https://github.com/anca1905/Sistem-Absensi-PT-DAMAI-JAYA-LESTARI"
          }
        />

        {/* PROJECT 7: SISTEM PAKAR KGB */}
        <Card
          img={projectSistemPakarKGB}
          title={"Sistem Pakar KGB"}
          description={
            "Expert system for early diagnosis of lymph node disorders (KGB) using Forward Chaining & Certainty Factor methods. Features interactive questionnaires and disease analysis."
          }
          icon={<FaLaravel className="text-red-600 text-2xl" />}
          icon_2={<FaBootstrap className="text-purple-600 text-2xl" />}
          icon_3={<FaJs className="text-yellow-400 text-2xl" />}
          icon_4={<FaPhp className="text-indigo-500 text-2xl" />}
          icon_5={<GrMysql className="text-blue-500 text-2xl" />}
          link={"https://sri.skillance.my.id/"}
          link_github={
            "https://github.com/anca1905/sri-kelenjar_getah_bening"
          }
        />

        {/* PROJECT 8: KLINIK GIGI ANGGERAJA */}
        <Card
          img={projectKlinikGigi}
          title={"Klinik Gigi Anggeraja"}
          description={
            "Dental clinic information and online appointment booking system for Klinik Gigi Anggeraja. Features real-time queue tracking, patient medical records, and WhatsApp notification bot."
          }
          icon={<TiHtml5 className="text-orange-500 text-2xl" />}
          icon_2={<FaCss3Alt className="text-blue-500 text-2xl" />}
          icon_3={<FaJs className="text-yellow-400 text-2xl" />}
          icon_4={<FaPhp className="text-indigo-500 text-2xl" />}
          icon_5={<GrMysql className="text-blue-500 text-2xl" />}
          link={"https://sigigi.skillance.cloud/"}
          link_github={
            "https://github.com/anca1905/Sistem-Informasi-Klinik-Gigi-Kecamatan-Anggeraja-"
          }
        />

        {/* PROJECT 9: KAMUS DIGITAL MORONENE */}
        <Card
          img={projectKamusMoronene}
          title={"Kamus Digital Moronene"}
          description={
            "Digital dictionary web platform dedicated to preserving the Moronene indigenous language. Features bilingual search, vocabulary categorization, audio pronunciation, and admin CMS."
          }
          icon={<TiHtml5 className="text-orange-500 text-2xl" />}
          icon_2={<FaCss3Alt className="text-blue-500 text-2xl" />}
          icon_3={<FaJs className="text-yellow-400 text-2xl" />}
          icon_4={<FaPhp className="text-indigo-500 text-2xl" />}
          icon_5={<GrMysql className="text-blue-500 text-2xl" />}
          link={"https://kamusmoronene.id/"}
          link_github={
            "https://github.com/anca1905/kamus-moronene"
          }
        />

        {/* PROJECT 10: CTP FINANCE */}
        <Card
          img={projectCahayaTani}
          title={"CTP Finance (Cahaya Tani)"}
          description={
            "Web-based financial management system for UMKM Cahaya Tani Poleang. Features real-time cash flow tracking, sales and purchasing (HPP) records, and profit & loss analytics dashboard."
          }
          icon={<TiHtml5 className="text-orange-500 text-2xl" />}
          icon_2={<FaBootstrap className="text-purple-600 text-2xl" />}
          icon_3={<FaJs className="text-yellow-400 text-2xl" />}
          icon_4={<FaPhp className="text-indigo-500 text-2xl" />}
          icon_5={<GrMysql className="text-blue-500 text-2xl" />}
          link={"https://sistem-ctp.skillance.cloud/"}
          link_github={
            "https://github.com/anca1905/CPT-Finance-Cahaya-Tani-Poleang"
          }
        />

        {/* PROJECT 11: SMPN 2 TANGGETADA */}
        <Card
          img={projectSMPN2Tanggetada}
          title={"SMPN 2 Tanggetada"}
          description={
            "Official school website and academic administration portal for SMP Negeri 2 Tanggetada. Features institutional profile, multi-role staff and teacher login, and student management."
          }
          icon={<FaLaravel className="text-red-600 text-2xl" />}
          icon_2={<RiTailwindCssFill className="text-cyan-400 text-2xl" />}
          icon_3={<FaJs className="text-yellow-400 text-2xl" />}
          icon_4={<FaPhp className="text-indigo-500 text-2xl" />}
          icon_5={<GrMysql className="text-blue-500 text-2xl" />}
          link={"https://smpn2tanggetada.sch.id/"}
        />

        <Card
          img={portofolio}
          title={"My Portfolio"}
          description={
            "I built this web portfolio to demonstrate my web development skills. In it, you'll find a variety of projects I've created."
          }
          icon={<TiHtml5 />}
          icon_2={<RiTailwindCssFill />}
          icon_3={<FaReact />}
          icon_4={<SiJavascript className=" text-yellow-400" />}
          classnameIconB={"hidden"}
          link={"https://anca1905.github.io/portofolio/"}
          link_github={
            "https://github.com/anca1905/portofolio"
          }
        />

        <Card
          img={javalearn}
          title={"JavaLearn"}
          description={
            "Landing page build for restaurant business with information about menu and connect to social media and whatsapp admin"
          }
          icon={<TiHtml5 className="text-orange-500" />}   // HTML
          icon_2={<FaBootstrap className="text-purple-600" />} // Bootstrap
          icon_3={<FaLaravel className="text-red-600" />}  // Laravel
          icon_4={<FaJs className="text-yellow-400" />}    // JavaScript
          classnameIconB={"hidden"}
          // link={"https://riskymahendraa.github.io/restaurant-landing-page/"}
          link_github={
            "https://github.com/riskymahendraa/restaurant-landing-page"
          }
        />
        <Card
          img={absensi}
          title={"Absensi Sekolah"}
          description={
            "Landing page build for carwash or motowash business with information about services and connect to social media and whatsapp admin"
          }
          // classnameIcon={"hidden"}
          icon={<TiHtml5 className="text-orange-500" />}       // HTML
          icon_2={<RiTailwindCssFill className="text-cyan-400" />} // Tailwind
          icon_3={<FaPhp className="text-indigo-500" />}       // PHP
          icon_4={<SiJavascript className="text-yellow-400" />} // JavaScript
          icon_5={<GrMysql className="text-blue-500" />}       // MySQL
          classnameIconT={"hidden"}
          // link={"https://riskymahendraa.github.io/motowashweb/"}
          link_github={"https://github.com/riskymahendraa/motowashweb"}
        />
      </div>
    </div>
  );
};

export default Portfolio;
