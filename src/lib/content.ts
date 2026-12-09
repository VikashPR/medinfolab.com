import { doc, getDoc } from "firebase/firestore";
import { db } from "./firebase";
import { getCollection } from "./firestore";
import facultyFallback from "@/data/faculty.json";

export type FacultyEntry = {
  id: string;
  title: string;
  description?: string;
  order: number;
};

export type FacultyAcademicLink = {
  id: string;
  label: string;
  url: string | null;
  order: number;
};

export type FacultyProfile = {
  id: string;
  name: string;
  role: string;
  department: string;
  institution: string;
  labRole?: string;
  photo: {
    url: string;
    alt: string;
  };
  about: string;
  research: FacultyEntry[];
  honours: FacultyEntry[];
  professionalActivities: FacultyEntry[];
  academicLinks: FacultyAcademicLink[];
  appointmentsEducation: FacultyEntry[];
};

export type ResearchArea = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  description: string;
  order?: number;
  orderIndex?: number;
  published?: boolean;
  imageUrl?: string;
};

export type Publication = {
  id: string;
  slug: string;
  title: string;
  authors: string[];
  venue: string;
  year: number;
  type: string;
  abstract: string;
  url: string;
  pdfUrl?: string;
  thumbnailUrl?: string;
  order?: number;
};

export type Facility = {
  id: string;
  slug: string;
  name: string;
  summary: string;
  category: string;
  availability?: string;
  order?: number;
  orderIndex?: number;
  published?: boolean;
  imageUrl?: string;
  updatedAt?: string;
};

export type NewsItem = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  date: string;
  category: string;
  url: string;
  order?: number;
  imageUrl?: string;
};

export type TeamMember = {
  id: string;
  name: string;
  role: string;
  summary: string;
  initials: string;
  order?: number;
  orderIndex?: number;
  avatarUrl?: string;
  avatarFocus?: { x: number; y: number; zoom: number };
  category?: string;
  subType?: string;
  credentials?: string;
  bio?: string;
  detailedBio?: string;
  labRoleDetail?: string;
  focus?: string[];
  skills?: string[];
  contributions?: string[];
  social?: {
    email?: string;
    linkedin?: string;
    scholar?: string;
    orcid?: string;
  };
  email?: string;
  linkedinUrl?: string;
  orcidUrl?: string;
  scholarUrl?: string;
  showEmail?: boolean;
  isPublic?: boolean;
  published?: boolean;
};

export async function getResearchAreas(): Promise<ResearchArea[]> {
  const fromFirestore = await getCollection<ResearchArea>("research");
  return fromFirestore || [];
}

export async function getPublications(): Promise<Publication[]> {
  const fromFirestore = await getCollection<Publication>("publications");
  return fromFirestore || [];
}

export async function getFacilities(): Promise<Facility[]> {
  const fromFirestore = await getCollection<Facility>("facilities");
  return fromFirestore || [];
}

export async function getNewsItems(): Promise<NewsItem[]> {
  const fromFirestore = await getCollection<NewsItem>("news");
  return fromFirestore || [];
}

export async function getTeamMembers(): Promise<TeamMember[]> {
  const fromFirestore = await getCollection<TeamMember & { recordType?: string }>("team");
  return (fromFirestore || []).filter(
    (m) => m.id !== "faculty-profile" && m.recordType !== "faculty-profile"
  );
}

export async function getFacultyProfile(): Promise<FacultyProfile> {
  const base = facultyFallback as unknown as FacultyProfile;
  try {
    const snap = await getDoc(doc(db, "team", "faculty-profile"));
    if (!snap.exists()) return base;
    const data = snap.data() as Partial<FacultyProfile>;
    return {
      ...base,
      ...data,
      id: "faculty-profile",
      photo: {
        url: data.photo?.url || base.photo?.url || "/media/nagarajan-ganapathy-portrait.jpg",
        alt: data.photo?.alt || base.photo?.alt || `Portrait of ${data.name || base.name}`,
      },
      research: Array.isArray(data.research) ? data.research : base.research,
      honours: Array.isArray(data.honours) ? data.honours : base.honours,
      professionalActivities: Array.isArray(data.professionalActivities)
        ? data.professionalActivities
        : base.professionalActivities,
      academicLinks: Array.isArray(data.academicLinks) ? data.academicLinks : base.academicLinks,
      appointmentsEducation: Array.isArray(data.appointmentsEducation)
        ? data.appointmentsEducation
        : base.appointmentsEducation,
    };
  } catch (error) {
    console.error('Error reading Firestore doc "team/faculty-profile":', error);
    return base;
  }
}
