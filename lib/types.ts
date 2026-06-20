export interface ScriptBeat {
  id: string;
  time: string;
  pacing: string;
  visuals: string;
  audio: string;
  text: string;
  dialogue: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  beats: ScriptBeat[];
}

export interface ScriptProject {
  id: string;
  user_id: string;
  title: string;
  description?: string;
  topic?: string;
  platform?: 'youtube' | 'tiktok' | 'instagram' | 'linkedin';
  duration?: '15s' | '30s' | '60s' | '120s';
  tone?: 'cinematic' | 'energetic' | 'educational' | 'conversational' | 'dramatic';
  created_at?: string;
  updated_at?: string;
}

export interface GenerateScriptRequest {
  topic: string;
  platform: 'youtube' | 'tiktok' | 'instagram' | 'linkedin';
  duration: '15s' | '30s' | '60s' | '120s';
  tone: 'cinematic' | 'energetic' | 'educational' | 'conversational' | 'dramatic';
}

export interface GenerateScriptResponse {
  beats: ScriptBeat[];
}
