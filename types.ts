export interface TimelineEvent {
  time: string;
  title: string;
  description: string;
  icon: 'castle' | 'carriage' | 'ring' | 'music';
}

export interface GuestParams {
  name?: string;
}