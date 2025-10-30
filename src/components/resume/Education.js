import React from 'react'
import { motion } from 'framer-motion';
import ResumeCard from './ResumeCard';

const Education = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 0.5 } }}
      className="w-full flex flex-col lgl:flex-row gap-10 lgl:gap-20"
    >
      {/* part one */}
      <div>
        <div className="py-6 lgl:py-12 font-titleFont flex flex-col gap-4">
          <p className="text-sm text-designColor tracking-[4px]">2022 - Present</p>
          <h2 className="text-3xl md:text-4xl font-bold">Education</h2>
        </div>
        <div className="mt-6 lgl:mt-14 w-full h-[1000px] border-l-[6px] border-l-black border-opacity-30 flex flex-col gap-10">
          <ResumeCard
            title="Bachelor's degree, English Language and Literature"
            subTitle="Hazara University (Oct 2022 - Jul 2026)"
            result="Islamabad, Pakistan"
            des="Pursuing a Bachelor's degree in English Language and Literature with a focus on digital marketing applications."
          />
        </div>
      </div>
      {/* part Two */}

      <div>
        <div className="py-6 lgl:py-12 font-titleFont flex flex-col gap-4">
          <p className="text-sm text-designColor tracking-[4px]">2025 - Present</p>
          <h2 className="text-3xl md:text-4xl font-bold">Certifications</h2>
        </div>
        <div className="mt-6 lgl:mt-14 w-full h-[1000px] border-l-[6px] border-l-black border-opacity-30 flex flex-col gap-10">
          <ResumeCard
            title="Content Marketing"
            subTitle="HubSpot Academy (Oct 2025 - Nov 2027)"
            result="Online"
            des="Certification in Content Marketing strategies and best practices from HubSpot Academy."
          />
          <ResumeCard
            title="Google Analytics Certification"
            subTitle="Google Digital Academy (Skillshop) (Oct 2025 - Oct 2026)"
            result="Online"
            des="Certification in Google Analytics for data-driven marketing insights and performance tracking."
          />
        </div>
      </div>
    </motion.div>
  );
}

export default Education