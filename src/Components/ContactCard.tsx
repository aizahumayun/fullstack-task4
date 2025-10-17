import React, { useState } from "react";
import type { ContactType } from "../types/types";

type ContactCardProps = {
  contact: ContactType;
};

const ContactCard = ({ contact }: ContactCardProps) => {
  const [isFiler, setIsFiler] = useState<boolean>(contact.isFiler);

  // Calculate age
  const calculateAge = () => {
    const birthYear = new Date(contact.dob).getFullYear();
    const currentYear = new Date().getFullYear();
    return currentYear - birthYear;
  };
  //Define tax rate globally, it can be reused  
  const taxRate = isFiler ? 0.11 : 0.22;

  // Calculate net salary
  const calculateTax = () => {
    const netSalary = contact.salary - contact.salary * taxRate;
    return netSalary.toFixed(0);
  };

  // Toggle filer status
  const toggleFiler = () => setIsFiler(!isFiler);

  // Status badge color
  const statusBadge = contact.isActive ? "bg-green-200 text-green-800" : "bg-red-200 text-red-800";

  return (
    <div className="bg-white shadow-xl rounded-2xl border border-gray-200 w-96 h-auto p-6">
      {/* Top section */}
      <div className="flex justify-between items-start mb-6">
        <div>
          <h2 className="font-semibold text-gray-800 text-xl">{contact.name}</h2>
          <p className="text-sm text-gray-500">ID: {contact.id}</p>
        </div>
        <p className="text-gray-700 font-medium">Age {calculateAge()}</p>
      </div>

      {/* Center section */}
      <div className="flex flex-col items-center text-center gap-3">
        <p className="text-gray-600">
          Date of Birth <br />
          <span className="font-medium">{contact.dob}</span>
        </p>

        <p className="text-gray-600">
          Status <br />
          <span className={`px-3 py-1 rounded-md text-sm font-semibold ${statusBadge}`}>
            {contact.isActive ? "Active" : "No Active"}
          </span>
        </p>

        <p className="text-gray-700">Gross Salary: Rs {contact.salary}</p>
        <p className="text-gray-900 font-semibold">
          Net Salary (after {taxRate * 100}% tax): Rs {calculateTax()}
        </p>
      </div>

      {/* Bottom section */}
      <div className="flex justify-between items-center mt-6">
        <div className="flex items-center gap-2">
          <label className="text-gray-700 font-medium">Is Filer:</label>
          <input
            type="checkbox"
            checked={isFiler}
            onChange={toggleFiler}
            className="w-4 h-4 accent-blue-600 cursor-pointer"
          />
        </div>

        <p className="text-gray-600 text-sm">DOB: {contact.dob}</p>
      </div>
    </div>
  );
};

export default ContactCard;
