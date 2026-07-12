export interface ParentInfo {
  father: string;
  mother: string;
}

export interface PersonInfo {
  fullName: string;
  nickname: string;
  parents: ParentInfo;
  address: string;
  image: string;
}

export interface EventDetails {
  title: string;
  day: string;
  dateStr: string;
  timeStr: string;
  location: string;
  dateObject: Date; // For countdown calculation
}

export interface MapDetails {
  url: string;
  iframeUrl: string;
  address: string;
}

export interface WeddingData {
  groom: PersonInfo;
  bride: PersonInfo;
  akad: EventDetails;
  resepsi: EventDetails;
  map: MapDetails;
}
