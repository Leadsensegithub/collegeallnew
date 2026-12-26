import type { DeliveryMode, DoctorateTrack } from "./data/doctorate-programs";

export type { DeliveryMode, DoctorateTrack };

export type CourseTypeOption =
  "UG Courses" | "PG Courses" | "Doctorate" | "Distance Education" | "Online Courses";

export type UniversityTypeOption = "Government" | "Private" | "Deemed University";

export type ProgramLevel = "UG" | "PG" | "Doctorate" | "Executive";

export type VerificationStatus = "Verified" | "Needs Confirmation" | "Not Published";

export type ProgrammeDeliveryFormat = "Online" | "On-Campus";

export type ProgrammeCategoryLabel =
  "PGDM / PGP" | "Executive Diploma" | "Full-Time PGDM" | "UG Degree" | "PG Degree";

export type HeroHighlightIcon = "people" | "chart" | "globe" | "layers";

export interface CourseHeroHighlight {
  readonly icon: HeroHighlightIcon;
  readonly text: string;
}

/** Rich "Why choose" card. `icon` is a key such as laptop | layers | calendar | target | globe. */
export interface CourseHighlightCard {
  readonly icon?: string | undefined;
  readonly title: string;
  readonly text: string;
}

export interface CourseAudienceCard {
  readonly title: string;
  readonly description: string;
  readonly image?: string | undefined;
  readonly alt?: string | undefined;
  readonly icon?:
    | "briefcase"
    | "compass"
    | "rocket"
    | "graduation-cap"
    | "trending-up"
    | "sparkles"
    | undefined;
}

export interface CourseCareerOpportunity {
  readonly icon?:
    | "briefcase"
    | "graduation-cap"
    | "compass"
    | "rocket"
    | "users"
    | "award"
    | undefined;
  readonly title: string;
  readonly description: string;
}

export interface CourseCareerOpportunitiesSection {
  readonly headingPrefix?: string | undefined;
  readonly headingHighlight: string;
  readonly headingSuffix?: string | undefined;
  readonly items: readonly CourseCareerOpportunity[];
}

export type DegreeBenefitIcon = "certificate" | "shield" | "clock" | "award" | "star";

export interface CourseDegreeHighlightBenefit {
  readonly icon: DegreeBenefitIcon;
  readonly title: string;
  readonly description: string;
}

export interface CourseDegreeHighlight {
  readonly headingPrefix: string;
  readonly headingHighlight: string;
  readonly headingSuffix?: string | undefined;
  readonly splitLayout?: "60-40" | "55-45" | "50-50" | undefined;
  readonly variant?: "soft-tint" | "clean-white" | undefined;
  readonly highlightTone?: "gold" | "blue" | undefined;
  readonly iconShape?: "rounded" | "circle" | undefined;
  readonly benefits: readonly CourseDegreeHighlightBenefit[];
  readonly certificateImage: string;
  readonly certificateAlt: string;
  readonly certificateCaption?: string | undefined;
}

export type PostDoctorateIcon = "book" | "cap" | "laptop" | "shield" | "handshake" | "award";

export interface CoursePostDoctorateItem {
  readonly icon: PostDoctorateIcon;
  readonly text: string;
}

export interface CoursePostDoctorateSection {
  readonly headingPrefix: string;
  readonly headingHighlight: string;
  readonly headingSuffix?: string | undefined;
  readonly highlightTone?: "gold" | "blue" | undefined;
  readonly items: readonly CoursePostDoctorateItem[];
}

export interface CourseProgramIntro {
  readonly headingPrefix?: string | undefined;
  readonly headingHighlight: string;
  readonly headingSuffix?: string | undefined;
  readonly description: string;
  readonly stats?: readonly string[] | undefined;
  readonly preserveOverview?: boolean | undefined;
  readonly expandableDescription?: boolean | undefined;
  readonly highlightTone?: "gold" | "blue" | undefined;
}

export interface CourseCareerOutcomeItem {
  readonly role: string;
  readonly salary: string;
}

export interface CourseCareerOutcomesSection {
  readonly headingHighlight: string;
  readonly headingSuffix: string;
  readonly description: string;
  readonly subheading: string;
  readonly items: readonly CourseCareerOutcomeItem[];
}

export interface CourseDoctoralJourneyStep {
  readonly stepNumber: string;
  readonly title: string;
  readonly points: readonly string[];
}

export interface CourseDoctoralJourneySection {
  readonly headingPrefix?: string | undefined;
  readonly headingHighlight: string;
  readonly headingSuffix?: string | undefined;
  readonly steps: readonly CourseDoctoralJourneyStep[];
}

export type AboutProgramFeatureIcon = "award" | "landmark" | "plane" | "sparkles" | "users";

export interface CourseAboutProgramStat {
  readonly value: string;
  readonly label: string;
}

export interface CourseAboutProgramFeature {
  readonly icon: AboutProgramFeatureIcon;
  readonly title: string;
  readonly description: string;
}

export interface CourseAboutProgramSection {
  readonly headingPrefix?: string | undefined;
  readonly headingHighlight: string;
  readonly headingSuffix?: string | undefined;
  readonly highlights: readonly CourseAboutProgramStat[];
  readonly features: readonly CourseAboutProgramFeature[];
  readonly image: string;
  readonly imageAlt: string;
}

export interface UniversityEntry {
  readonly id: string;
  readonly slug: string;
  readonly name: string;
  readonly shortName: string;
  readonly city: string;
  readonly state: string;
  readonly country?: string | null | undefined;
  readonly courseCategory: string;
  readonly courseTypes: readonly CourseTypeOption[];
  readonly universityType?: UniversityTypeOption | undefined;
  readonly logo?: string | undefined;
  readonly logoUrl?: string | null | undefined;
  readonly headerLogo?: string | undefined;
  readonly campusImage?: string | undefined;
  readonly heroImage?: string | undefined;
  readonly coverImageUrl?: string | null | undefined;
  readonly overview: string;
  readonly highlights: readonly string[];
  readonly accreditation?: readonly string[] | undefined;
  readonly note?: string | undefined;
  readonly recognitions?: readonly UniversityPartnerLogoItem[] | undefined;
  readonly industryPartners?: readonly UniversityPartnerLogoItem[] | undefined;
  readonly trainingPartners?: readonly UniversityPartnerLogoItem[] | undefined;
  readonly testimonials?: readonly UniversityTestimonialItem[] | undefined;
  readonly testimonialsTitle?: string | undefined;
  readonly testimonialsSubtitle?: string | undefined;
  readonly faculty?: readonly UniversityFacultyMember[] | undefined;
  readonly facultyTitle?: string | undefined;
  readonly facultySubtitle?: string | undefined;
  readonly accreditations?: readonly UniversityAccreditationItem[] | undefined;
  readonly accreditationTitle?: string | undefined;
  readonly learnerProfiles?: readonly UniversityLearnerProfile[] | undefined;
  readonly learnerTitle?: string | undefined;
  readonly learnerSubtitle?: string | undefined;
}

export interface UniversityPartnerLogoItem {
  readonly name: string;
  readonly logo: string;
  readonly alt?: string | undefined;
  readonly href?: string | undefined;
}

export interface SourceReference {
  readonly id: string;
  readonly universityId: string;
  readonly label: string;
  readonly pageTitle?: string | undefined;
  readonly url: string;
  readonly verifiedOn: string;
  readonly notes?: string | undefined;
}

export interface DiscrepancyFlag {
  readonly id: string;
  readonly universityId: string;
  readonly programId?: string | undefined;
  readonly title: string;
  readonly description: string;
  readonly sourceUrls: readonly string[];
  readonly verifiedOn: string;
}

export interface UniversityDirectorProfile {
  readonly name: string;
  readonly title: string;
  readonly photoUrl?: string | undefined;
  readonly message: readonly string[];
  readonly quote?: string | undefined;
  readonly fullMessageUrl?: string | undefined;
}

export interface UniversityVideoItem {
  readonly id: string;
  readonly title?: string | undefined;
  readonly category?: string | undefined;
}

export interface UniversityVideosConfig {
  readonly channelUrl?: string | undefined;
  readonly items: readonly UniversityVideoItem[];
}

export interface UniversityRecruiterItem {
  readonly name: string;
  readonly logo?: string | undefined;
  readonly logoScale?: number | undefined;
}

export interface UniversityFacultyMember {
  readonly name: string;
  readonly role: string;
  readonly photoUrl?: string | undefined;
  readonly photo?: string | undefined;
  readonly organization?: string | undefined;
  readonly companyLogo?: string | undefined;
  readonly background?: string | undefined;
  readonly linkedinUrl?: string | undefined;
  readonly profileUrl?: string | undefined;
  readonly tag?: string | undefined;
}

export interface UniversityAccreditationItem {
  readonly name: string;
  readonly shortName?: string | undefined;
  readonly logo?: string | undefined;
  readonly alt?: string | undefined;
  readonly description: string;
}

export interface UniversityLearnerProfile {
  readonly name: string;
  readonly company?: string | undefined;
  readonly title: string;
  readonly background?: string | undefined;
  readonly photo?: string | undefined;
  readonly linkedinUrl?: string | undefined;
}

export interface UniversitySampleCertificatePoint {
  readonly title: string;
  readonly text: string;
  readonly icon?: "badge" | "globe" | "shield" | undefined;
}

export interface UniversitySampleCertificate {
  readonly image: string;
  readonly downloadUrl?: string | undefined;
  readonly title?: string | undefined;
  readonly description?: string | undefined;
  readonly points?: readonly UniversitySampleCertificatePoint[] | undefined;
}

export interface UniversityStudentStory {
  readonly name: string;
  readonly programme: string;
  readonly quote: string;
  readonly photoUrl?: string | undefined;
}

export interface UniversityTestimonialItem {
  readonly quote: string;
  readonly name: string;
  readonly programme: string;
  readonly photo?: string | undefined;
}

export interface UniversityProfile {
  readonly universityId: string;
  readonly officialTitle: string;
  readonly primarySourceUrl: string;
  readonly verifiedOn: string;
  readonly establishedYear?: number | undefined;
  readonly heroBadgeText?: string | undefined;
  readonly heroImage?: string | undefined;
  readonly heroSummary?: string | undefined;
  readonly recognitionFullName?: string | undefined;
  readonly heroHighlights?: readonly CourseHeroHighlight[] | undefined;
  readonly campusAddress: string;
  readonly detailedOverview: string;
  readonly recognitionAndAccreditation: readonly string[];
  readonly learningModesSummary: string;
  readonly keyMetrics: readonly { readonly label: string; readonly value: string }[];
  readonly contactEmail?: string | undefined;
  readonly contactPhone?: string | undefined;
  readonly hiringPartners?: readonly (string | UniversityRecruiterItem)[] | undefined;
  readonly recruiters?: readonly (string | UniversityRecruiterItem)[] | undefined;
  readonly recruitersSummary?: string | undefined;
  readonly faculty?: readonly UniversityFacultyMember[] | undefined;
  readonly sampleCertificate?: UniversitySampleCertificate | undefined;
  readonly studentStories?: readonly UniversityStudentStory[] | undefined;
  readonly vision?: string | undefined;
  readonly mission?: string | undefined;
  readonly coreValues?: readonly string[] | undefined;
  readonly visionSubtitle?: string | undefined;
  readonly director?: UniversityDirectorProfile | undefined;
  readonly videos?: UniversityVideosConfig | undefined;
  readonly recognitions?: readonly UniversityPartnerLogoItem[] | undefined;
  readonly industryPartners?: readonly UniversityPartnerLogoItem[] | undefined;
  readonly trainingPartners?: readonly UniversityPartnerLogoItem[] | undefined;
  readonly testimonials?: readonly UniversityTestimonialItem[] | undefined;
  readonly testimonialsTitle?: string | undefined;
  readonly testimonialsSubtitle?: string | undefined;
  readonly facultyTitle?: string | undefined;
  readonly facultySubtitle?: string | undefined;
  readonly accreditations?: readonly UniversityAccreditationItem[] | undefined;
  readonly accreditationTitle?: string | undefined;
  readonly learnerProfiles?: readonly UniversityLearnerProfile[] | undefined;
  readonly learnerTitle?: string | undefined;
  readonly learnerSubtitle?: string | undefined;
}

export interface ProgramRecord {
  readonly id: string;
  readonly universityId: string;
  readonly slug: string;
  readonly name: string;
  readonly shortCode: string;
  readonly degreeType: string;
  readonly level: ProgramLevel;
  readonly programmeCategory?: ProgrammeCategoryLabel | undefined;
  readonly deliveryFormat?: ProgrammeDeliveryFormat | undefined;
  readonly mode?: DeliveryMode | undefined;
  readonly learningMode: string;
  readonly classSchedule?: string | undefined;
  readonly duration: string;
  readonly heroImage?: string | undefined;
  readonly heroSummary?: string | undefined;
  readonly recognitionFullName?: string | undefined;
  readonly heroHighlights?: readonly CourseHeroHighlight[] | undefined;
  readonly overviewText?: string | undefined;
  readonly semesterCount?: number | undefined;
  readonly termLabelUnit?: string | undefined;
  readonly totalCredits?: number | undefined;
  readonly department?: string | undefined;
  readonly certificateAwarded?: string | undefined;
  readonly intakeInfo?: string | undefined;
  readonly overview: string;
  readonly highlights: readonly string[];
  /** Optional rich highlight cards; when present they replace `highlights` in "Why choose". */
  readonly highlightCards?: readonly CourseHighlightCard[] | undefined;
  readonly targetAudienceTitle?: string | undefined;
  readonly targetAudience?: readonly CourseAudienceCard[] | undefined;
  readonly degreeHighlight?: CourseDegreeHighlight | undefined;
  readonly postDoctorateOutcomes?: CoursePostDoctorateSection | undefined;
  readonly programIntro?: CourseProgramIntro | undefined;
  readonly aboutProgram?: CourseAboutProgramSection | undefined;
  readonly doctoralJourney?: CourseDoctoralJourneySection | undefined;
  readonly careerOutcomesSection?: CourseCareerOutcomesSection | undefined;
  readonly careerOpportunitiesSection?: CourseCareerOpportunitiesSection | undefined;
  readonly scholarshipBadgeText?: string | undefined;
  readonly scholarshipNote?: string | undefined;
  /** Optional full programme title shown as a pill in "Programme at a Glance". */
  readonly courseFullName?: string | undefined;
  readonly learningMethodology?: readonly string[] | undefined;
  readonly careerOutcomes?: readonly string[] | undefined;
  readonly industryCertifications?: readonly string[] | undefined;
  readonly verifiedPerSemesterTuition?: number | undefined;
  readonly verifiedTotalTuition?: number | undefined;
  readonly tuitionSummaryText: string;
  readonly registrationFeeAmount?: number | undefined;
  readonly immersionFee?: number | string | null | undefined;
  readonly scholarshipFee?: number | null | undefined;
  readonly tracks?: readonly DoctorateTrack[] | undefined;
  readonly accreditation?: readonly string[] | undefined;
  readonly programNote?: string | undefined;
  readonly additionalFeeSummary?: string | undefined;
  readonly emiStartingPerMonth?: number | undefined;
  readonly emiSummaryText?: string | undefined;
  readonly curriculumStatusNote?: string | undefined;
  readonly officialBrochureUrl?: string | undefined;
  readonly officialBrochureNote?: string | undefined;
  readonly sourceUrl: string;
  readonly sourcePageTitle?: string | undefined;
  readonly verifiedOn: string;
  readonly verificationStatus?: VerificationStatus | undefined;
  readonly conflictingInformation?: string | undefined;
  readonly counselorNotes?: string | undefined;
}

export interface SpecializationRecord {
  readonly id: string;
  readonly universityId: string;
  readonly programId: string;
  readonly name: string;
  readonly summary?: string | undefined;
  readonly topics?: readonly string[] | undefined;
  readonly partnerCollaboration?: string | undefined;
  readonly accreditationNote?: string | undefined;
  readonly perSemesterFee?: number | undefined;
  readonly totalTuitionFee?: number | undefined;
  readonly emiPerMonth?: number | undefined;
  readonly sourceUrl: string;
  readonly verifiedOn: string;
}

export interface CurriculumCourse {
  readonly code?: string | undefined;
  readonly title: string;
  readonly credits?: number | undefined;
  readonly description?: string | undefined;
}

export interface CurriculumTermRecord {
  readonly id: string;
  readonly universityId: string;
  readonly programId: string;
  readonly termLabel: string;
  readonly subtitle?: string | undefined;
  readonly courses: readonly CurriculumCourse[];
}

export interface SemesterFeeComponent {
  readonly label: string;
  readonly amount: number;
  readonly category: "tuition" | "examination" | "registration" | "other";
  readonly refundable?: boolean | undefined;
}

export interface SemesterFeeRecord {
  readonly id: string;
  readonly universityId: string;
  readonly programId: string;
  readonly termLabel: string;
  readonly durationLabel?: string | undefined;
  readonly tuitionAmount?: number | undefined;
  readonly termGrandTotal?: number | undefined;
  readonly components?: readonly SemesterFeeComponent[] | undefined;
  readonly note?: string | undefined;
  readonly sourceUrl: string;
  readonly verifiedOn: string;
}

export type AdditionalFeeCategory = "application" | "registration" | "examination" | "other";

export interface AdditionalFeeRecord {
  readonly id: string;
  readonly universityId: string;
  readonly programId?: string | undefined;
  readonly category: AdditionalFeeCategory;
  readonly label: string;
  readonly amount?: number | undefined;
  readonly amountDisplay: string;
  readonly frequency: string;
  readonly refundable?: boolean | undefined;
  readonly notes?: string | undefined;
  readonly sourceUrl: string;
  readonly verifiedOn: string;
}

export interface ScholarshipRecord {
  readonly id: string;
  readonly universityId: string;
  readonly programIds?: readonly string[] | undefined;
  readonly name: string;
  readonly benefit: string;
  readonly eligibilityNotes?: string | undefined;
  readonly sourceUrl: string;
  readonly verifiedOn: string;
}

export interface EligibilityRecord {
  readonly id: string;
  readonly universityId: string;
  readonly programId: string;
  readonly minimumQualification: string;
  readonly minimumMarks?: string | undefined;
  readonly entranceExamRequirement: string;
  readonly workExperienceRequirement?: string | undefined;
  readonly prerequisiteSubjects?: string | undefined;
  readonly foreignEducationRequirement?: string | undefined;
  readonly finalYearEligible?: boolean | undefined;
  readonly notes?: readonly string[] | undefined;
  readonly sourceUrl: string;
  readonly verifiedOn: string;
}

export interface AdmissionProcessRecord {
  readonly id: string;
  readonly universityId: string;
  readonly programIds?: readonly string[] | undefined;
  readonly overview: string;
  readonly steps: readonly {
    readonly stepNumber: number;
    readonly title: string;
    readonly description: string;
  }[];
  readonly importantDates?:
  readonly { readonly label: string; readonly value: string }[] | undefined;
  readonly requiredDocuments?: readonly string[] | undefined;
  readonly sourceUrl: string;
  readonly verifiedOn: string;
}

export interface FaqRecord {
  readonly id: string;
  readonly universityId: string;
  readonly programId?: string | undefined;
  readonly category: string;
  readonly question: string;
  readonly answer: string;
  readonly sourceUrl: string;
  readonly verifiedOn: string;
}

export interface ResolvedCourseBundle {
  readonly university: UniversityEntry;
  readonly profile: UniversityProfile;
  readonly program: ProgramRecord;
  readonly specializations: readonly SpecializationRecord[];
  readonly curriculum: readonly CurriculumTermRecord[];
  readonly semesterFees: readonly SemesterFeeRecord[];
  readonly additionalFees: readonly AdditionalFeeRecord[];
  readonly scholarships: readonly ScholarshipRecord[];
  readonly eligibility: EligibilityRecord | undefined;
  readonly admissions: AdmissionProcessRecord | undefined;
  readonly faqs: readonly FaqRecord[];
  readonly discrepancies: readonly DiscrepancyFlag[];
  readonly sourceReferences: readonly SourceReference[];
}

export interface ResolvedUniversityBundle {
  readonly university: UniversityEntry;
  readonly profile: UniversityProfile;
  readonly programs: readonly ProgramRecord[];
  readonly specializations: readonly SpecializationRecord[];
  readonly semesterFees: readonly SemesterFeeRecord[];
  readonly additionalFees: readonly AdditionalFeeRecord[];
  readonly scholarships: readonly ScholarshipRecord[];
  readonly eligibilityRecords: readonly EligibilityRecord[];
  readonly admissions: readonly AdmissionProcessRecord[];
  readonly faqs: readonly FaqRecord[];
  readonly discrepancies: readonly DiscrepancyFlag[];
  readonly sourceReferences: readonly SourceReference[];
}

// Reusable domain aliases aligned with external catalog specifications
export type University = UniversityEntry;
export type Programme = ProgramRecord;
export type ProgrammeCategory = ProgrammeCategoryLabel;
export type ProgrammeSpecialization = SpecializationRecord;
export type Curriculum = CurriculumTermRecord;
export type Eligibility = EligibilityRecord;
export type ProgrammeFee = SemesterFeeRecord;
export type AdditionalFee = AdditionalFeeRecord;
export type Scholarship = ScholarshipRecord;
export type AdmissionRequirement = AdmissionProcessRecord;
