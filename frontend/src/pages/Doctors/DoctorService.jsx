import React from 'react';

const DoctorService = () => {
  return (
    <div>
      <div className="mb-[50px]">
        <h4 className="text-[20px] leading-[30px] font-bold text-headingColor mb-[30px]">
          Services provided by Dr. Muhibur Rahman:
        </h4>
        <ul className="list-disc list-inside text-[16px] leading-7 text-textColor">
          <li>Minimally Invasive Surgeries (Laparoscopic & Robotic-assisted procedures)</li>
          <li>General Surgery (Appendectomy, Hernia Repairs, and Gallbladder Surgery)</li>
          <li>Trauma and Emergency Surgical Care</li>
          <li>Colorectal Surgery</li>
          <li>Endoscopic Procedures (Diagnostic and Therapeutic)</li>
          <li>Oncological Surgeries</li>
          <li>Pre- and Post-operative Care and Consultation</li>
          <li>Chronic Pain Management for Surgical Patients</li>
          <li>Second Opinions on Complex Surgical Cases</li>
          <li>Comprehensive Health Assessments and Treatment Planning</li>
        </ul>
      </div>
    </div>
  );
};

export default DoctorService;
