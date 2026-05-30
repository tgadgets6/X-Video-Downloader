export interface TweetAuthor {
  name: string;
  screenName: string;
  avatarUrl: string;
}

export interface VideoFormat {
  id: 'hd' | 'sd' | 'audio';
  name: string;
  resolution: string;
  url: string;
  type: 'video' | 'audio';
  bitrate?: number;
}

export interface TweetVideoDetails {
  id: string;
  url: string;
  text: string;
  author: TweetAuthor;
  thumbnail: string;
  formats: VideoFormat[];
}

export interface ApiResponse {
  success: boolean;
  data?: TweetVideoDetails;
  error?: string;
  details?: string;
}
