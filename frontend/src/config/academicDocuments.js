import { FiBookOpen, FiFileText, FiCalendar, FiSun, FiEdit3 } from 'react-icons/fi';

export const ACADEMIC_PUBLICATIONS = [
  {
    id: 'academic-calendar',
    title: 'Academic Calendar',
    category: 'Academic Calendar',
    description:
      'Official S.S. Global Public School Academic Calendar detailing term dates, holidays, and examination schedules.',
    shortDescription: 'Official S.S. Global Public School Academic Calendar',
    icon: FiCalendar,
    isAvailable: true,
    pdfUrl: '/pdf/ACADEMIC%20CALENDER..pdf',
    downloadFilename: 'Academic_Calendar_SS_Global_Public_School.pdf',
  },
  {
    id: 'book-list',
    title: 'Book List',
    category: 'Book List',
    description:
      'Official S.S. Global Public School Book List for 2027 detailing prescribed textbooks and notebooks.',
    shortDescription: 'Official S.S. Global Public School Book List 2027',
    icon: FiBookOpen,
    isAvailable: true,
    pdfUrl: '/pdf/SS_Global_Public_School_Book_List_2027.pdf',
    downloadFilename: 'SS_Global_Public_School_Book_List_2027.pdf',
  },
  {
    id: 'syllabus',
    title: 'Syllabus',
    category: 'Syllabus',
    description: 'Class-wise academic syllabus guidelines for the current session.',
    shortDescription: 'Class-wise academic syllabus guidelines',
    icon: FiFileText,
    isAvailable: false,
  },
  {
    id: 'holiday-calendar',
    title: 'Holiday Calendar',
    category: 'Holiday Calendar',
    description:
      'Official S.S. Global Public School Holiday Calendar for 2027 listing scheduled school holidays and vacations.',
    shortDescription: 'Official S.S. Global Public School Holiday Calendar 2027',
    icon: FiSun,
    isAvailable: true,
    pdfUrl: '/pdf/SS_Global_Public_School_Holiday_Calendar_2027.pdf',
    downloadFilename: 'SS_Global_Public_School_Holiday_Calendar_2027.pdf',
  },
  {
    id: 'annual-calendar',
    title: 'Annual Calendar',
    category: 'Annual Calendar',
    description:
      'Official S.S. Global Public School Annual Calendar for 2027 outlining academic events, assessments, and activities.',
    shortDescription: 'Official S.S. Global Public School Annual Calendar 2027',
    icon: FiEdit3,
    isAvailable: true,
    pdfUrl: '/pdf/SS_Global_Public_School_Annual_Calendar_2027.pdf',
    downloadFilename: 'SS_Global_Public_School_Annual_Calendar_2027.pdf',
  },
];
