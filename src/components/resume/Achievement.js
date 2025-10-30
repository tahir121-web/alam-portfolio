import React from "react";
import { motion } from "framer-motion";
import ResumeCard from "./ResumeCard";

const Achievement = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 0.5 } }}
      className="py-12 font-titleFont flex gap-20"
    >
      <div>
        <div className="py-12 font-titleFont flex flex-col gap-4">
          <p className="text-sm text-designColor tracking-[4px]">2020 - Present</p>
          <h2 className="text-4xl font-bold">Professional Achievements</h2>
        </div>
        <div className="mt-14 w-full h-[1000px] border-l-[6px] border-l-black border-opacity-30 flex flex-col gap-10">
          <ResumeCard
            title="Premium Website Development"
            subTitle="Forbes.com Style Implementation"
            result="High-Profile Project"
            des="Successfully developed and optimized premium websites with Forbes.com level design standards and performance metrics, focusing on user experience and search engine optimization."
          />
          <ResumeCard
            title="Agency Collaboration"
            subTitle="RTEETECH Digital Marketing Agency"
            result="Strategic Partnership"
            des="Collaborated with RTEETECH digital marketing agency to deliver comprehensive SEO and content marketing solutions, resulting in improved client rankings and organic traffic growth."
          />
          <ResumeCard
            title="International Partnership"
            subTitle="Awisee.com (UK) Digital Marketing Agency"
            result="Global Collaboration"
            des="Partnered with Awisee.com, a UK-based digital marketing agency, to provide specialized SEO and content strategy services for international clients, expanding market reach and expertise."
          />
        </div>
      </div>
      <div>
        <div className="py-12 font-titleFont flex flex-col gap-4">
          <p className="text-sm text-designColor tracking-[4px]">2022 - Present</p>
          <h2 className="text-4xl font-bold">Leadership Roles</h2>
        </div>
        <div className="mt-14 w-full h-[1000px] border-l-[6px] border-l-black border-opacity-30 flex flex-col gap-10">
          <ResumeCard
            title="Founder & CEO"
            subTitle="MA Digital Marketing Agency"
            result="Business Leadership"
            des="Founded and currently serving as CEO of MA Digital Marketing Agency, providing specialized SEO, content marketing, and digital strategy services to businesses seeking online growth and visibility."
          />
          <ResumeCard
            title="Content Marketing Strategist"
            subTitle="SEO Specialist Services"
            result="Client Success"
            des="Delivering high-impact content marketing strategies and technical SEO solutions that drive significant organic traffic growth and improved search rankings for clients across various industries."
          />
          <ResumeCard
            title="Digital Marketing Consultant"
            subTitle="Remote Projects & Collaborations"
            result="Global Impact"
            des="Providing expert digital marketing consultation for remote projects, helping businesses optimize their online presence and achieve measurable results through data-driven strategies."
          />
        </div>
      </div>
    </motion.div>
  );
};

export default Achievement;