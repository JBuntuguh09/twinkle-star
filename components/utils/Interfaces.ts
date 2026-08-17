
export interface ApiResponse<T> {
  status: boolean;
  code: number;
  message: string;
  data: T;
}

export interface ApiResponse<T> {
  status: boolean;
  code: number;
  message: string;
  data: T;
  pagination?: Pagination;
}

export interface Pagination {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNext: boolean;
  hasPrevious: boolean;
}

export interface Guardian {
  id: number;
  code: string | null;
  studentGuardians: StudentGuardian[] | [];

  person: Person;
  //ledger: Ledger[];
  occupation: string;
  relationship: string;
  branch: Branch;
  organizationId: number;
  branchId: number;
  status: string;
  createdBy: string | null;
  updatedBy: string | null;
  createdDatetime: string;
  updatedDatetime: string;
}

export interface Student {
  id: number;
  code: string;
  organizationId: number;
  branchId: number;
  studentGuardians: StudentGuardian[] | [];
  classroom: Classroom | null;
  subjects: Subject[] | [];
  person: Person;
  status: string;
  createdBy: string | null;
  updatedBy: string | null;
  createdDatetime: string;
  updatedDatetime: string;
}

export interface LoginResponse {
  status: boolean;
  code: number;
  message: string;
  data: LoginData;
}

export interface LoginData {
  access_token: string;
  user: User;
}

export interface User {
  id: number;
  username: string;
  email: string;
  password: string;
  hasLoggedInBefore: string;
  firstLoginDateTime: string | null;
  status: string;
  person: Person;
  role: Role;
  createdBy: string;
}

export interface Person {
  id: number;
  code: string | null;
  title: string;
  firstName: string;
  middleName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  phoneNumber2: string;
  address: string;
  city: string | null;
  region: string | null;
  country: string | null;
  digitalAddress: string | null;
  nearestLandmark: string | null;
  religion: string | null;
  gender: string;
  dateOfBirth: string;
  nationalId: string | null;
  passportNumber: string | null;
  nationality: string | null;
  maritalStatus: string | null;
  organizationId: number;
  branchId: number;
  branch: Branch;
  image: string | null;
  status: string;
  createdBy: string;
  updatedBy: string;
  createdDatetime: string;
  updatedDatetime: string;
}

export interface Branch {
  id: number;
  name: string;
  motto: string;
  location: string;
  nearestLandmark: string;
  digitalAddress: string;
  city: string;
  region: string;
  country: string;
  organization: Organization | null;
  status: string;
  createdBy: string | null;
  updatedBy: string | null;
  createdDatetime: string;
  updatedDatetime: string;
}

export interface Organization {
  id: number;
  name: string;
  description: string;
  status: string;
  createdBy: string;
  updatedBy: string | null;
  createdDatetime: string;
  updatedDatetime: string;
}

export interface Role {
  id: number;
  name: string;
  description: string;
  status: string;
  createdBy: string | null;
  updatedBy: string | null;
  createdDatetime: string;
  updatedDatetime: string;
}

export interface ClassroomResponse {
  status: boolean;
  code: number;
  message: string;
  data: Classroom[];
}

export interface Classroom {
  id: number;
  code: string;
  name: string;
  description: string;
  term: Term;
  branch: Branch;
  status: string;
  createdBy: string | null;
  updatedBy: string | null;
  createdDatetime: string;
  updatedDatetime: string;
  totalTeachers: number;
  totalStudents: number;
}

export interface Term {
  id: number;
  code: string;
  name: string;
  description: string;
  startDate: string;
  endDate: string;
  isCurrentTerm: boolean;
  isHoliday: boolean;
  organizationId: number | null;
  branchId: number | null;
  status: string;
  createdBy: string | null;
  updatedBy: string | null;
  createdDatetime: string;
  updatedDatetime: string;
}

export interface Subject {
  id: number;
  code: string;
  name: string;
  description: string;
  credits: number;
  department: string;
  organizationId: number;
  branchId: number;
  isElective: boolean;
  isCore: boolean;
  isOptional: boolean;
  teachers: Teacher[];
  students: Student[];
  classrooms: Classroom[];
  status: string;
  createdBy: string;
  updatedBy: string | null;
  createdDatetime: string;
  updatedDatetime: string;
}

export interface StudentGuardian {
  id: number;
  guardianId: number;
  studentId: number;
  relationship: string;
  livingWith: boolean;
  isPrimary: boolean;
  status: string;
  createdBy: string;
  updatedBy: string | null;
  createdDatetime: string;
  updatedDatetime: string;
}

export interface Teacher {
  id: number;
  code: string;
  dateOfJoining: string | null;
  person: Person;
  branch: Branch;
  subjects: Subject[] | [];
  classrooms: Classroom[] | [];
  organizationId: number | null;
  branchId: number;
  status: string;
  createdBy: string | null;
  updatedBy: string | null;
  createdDatetime: string;
  updatedDatetime: string;
  totalGrades: number;
}


export interface TeacherSummary{
  totalTeachers: number;
  activeTeachers: number;
  inactiveTeachers: number;
  maleTeachers: number;
  femaleTeachers: number;
}

export interface SubjectSummary{
  totalSubjects: number;
    activeSubjects: number;
    inactiveSubjects: number;
    coreSubjects: number;
    electiveSubjects: number;
    optionalSubjects: number;
    totalStudents: number;
    totalTeachers: number;
}
