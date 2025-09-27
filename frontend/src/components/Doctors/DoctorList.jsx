import React from "react";
import { doctors } from "./../../assets/data/doctors";
import DoctorCard from "./DoctorCard";

const DoctorList = () => {
    return (
      <div className="flex justify-center gap-5 overflow-x-auto mt-[30px] lg:mt-[55px] px-8">
        {doctors.map((doctor, index) => (
          <DoctorCard key={index} doctor={doctor} />
        ))}
      </div>
    );
  };
  
  export default DoctorList;
  
  
  