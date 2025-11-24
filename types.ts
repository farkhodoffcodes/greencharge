export interface ChargingStation {
  id: string;
  name: string;
  location: string;
  voltage: string;
  status: 'available' | 'charging' | 'maintenance';
  distance: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}
