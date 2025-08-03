import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

const StudentSchoolModule = buildModule("StudentSchoolModule", (m) => {
  const studentSchool = m.contract("StudentSchool");
  return { studentSchool };
});



export default StudentSchoolModule;