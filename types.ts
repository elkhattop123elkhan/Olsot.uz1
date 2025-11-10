
export interface Job {
  id: string;
  title: string;
  description: string;
  serviceType: string;
  payment: string;
  phone: string;
}

export enum UserRole {
  JOB_SEEKER = 'job_seeker',
  EMPLOYER = 'employer',
}

export enum Language {
  UZ = 'uz',
  RU = 'ru',
}

export interface Translations {
  [key: string]: {
    [lang in Language]: string;
  };
}

export interface ChatMessage {
    sender: 'user' | 'bot';
    text: string;
    jobs?: Job[];
}

export type View = 'role_selection' | 'job_list' | 'job_detail' | 'post_job' | 'favorites_list' | 'chat';