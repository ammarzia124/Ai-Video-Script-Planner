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
