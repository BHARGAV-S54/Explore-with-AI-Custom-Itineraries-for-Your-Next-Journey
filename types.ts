
export enum Persona {
  INDIVIDUAL = 'INDIVIDUAL',
  AGENCY = 'AGENCY',
  CREATOR = 'CREATOR'
}

export interface User {
  email: string;
  name: string;
  avatar?: string;
}

export interface ItineraryRequest {
  origin?: string;
  destination: string;
  duration: number; // Days
  nights: number;
  interests: string[];
  extraPreferences?: string;
  budget?: string;
  groupSize?: number;
  tone?: string;
  persona: Persona;
  clientName?: string;
}

export interface GroundingChunk {
  web?: {
    uri?: string;
    title?: string;
  };
  maps?: {
    uri?: string;
    title?: string;
  };
}

export interface TravelResult {
  content: string;
  groundingLinks: GroundingChunk[];
}
