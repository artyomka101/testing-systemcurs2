export interface UserProfile {
    fullName: string;
    organization: string;
    avatar: string;
    social: string;
    studyDirections: StudyDirection[];
}

export interface StudyDirection {
    group: string;
    course: string;
    direction: string;
}