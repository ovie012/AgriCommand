export interface Farm {
  id: string;
  name: string;
  location: string;
  size: number;
  sizeUnit: string;
  totalFields: number;
  activeCrops: number;
  livestockCount: number;
  healthScore: number;
  createdAt: string;
}

export interface Field {
  id: string;
  name: string;
  size: number;
  sizeUnit: string;
  cropType: string;
  soilType: string;
  irrigationStatus: "active" | "inactive" | "scheduled";
  status: "planted" | "fallow" | "harvesting" | "preparing";
}

export interface Crop {
  id: string;
  name: string;
  fieldId: string;
  fieldName: string;
  plantedDate: string;
  expectedHarvest: string;
  growthStage: "seedling" | "vegetative" | "flowering" | "fruiting" | "harvest-ready";
  healthStatus: "healthy" | "warning" | "critical";
  progress: number;
  estimatedYield: number;
  yieldUnit: string;
}

export interface LivestockAnimal {
  id: string;
  tag: string;
  type: string;
  breed: string;
  age: number;
  weight: number;
  healthStatus: "healthy" | "sick" | "under-treatment";
  lastCheckup: string;
  group: string;
}

export interface WeatherData {
  temperature: number;
  humidity: number;
  windSpeed: number;
  condition: string;
  rainProbability: number;
  uvIndex: number;
  forecast: WeatherForecast[];
}

export interface WeatherForecast {
  day: string;
  high: number;
  low: number;
  condition: string;
  rainProbability: number;
}

export interface InventoryItem {
  id: string;
  name: string;
  category: "seeds" | "fertilizer" | "equipment" | "pesticide";
  quantity: number;
  unit: string;
  minStock: number;
  supplier: string;
  lastRestocked: string;
}

export interface FinanceRecord {
  id: string;
  type: "income" | "expense";
  category: string;
  amount: number;
  date: string;
  description: string;
}

export interface Activity {
  id: string;
  type: "planting" | "harvest" | "irrigation" | "alert" | "finance" | "livestock";
  description: string;
  timestamp: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: "info" | "warning" | "error" | "success";
  read: boolean;
  timestamp: string;
}

export interface MarketProduct {
  id: string;
  name: string;
  category: string;
  price: number;
  unit: string;
  quantity: number;
  status: "listed" | "sold" | "pending";
  listedDate: string;
}

export interface IrrigationZone {
  id: string;
  name: string;
  fieldName: string;
  status: "active" | "inactive" | "scheduled";
  waterUsage: number;
  lastRun: string;
  nextScheduled: string;
  method: string;
}

export interface PestIncident {
  id: string;
  cropName: string;
  fieldName: string;
  pestType: string;
  severity: "low" | "medium" | "high";
  detectedDate: string;
  status: "active" | "treated" | "resolved";
  aiConfidence?: number;
}

export type CropYieldDataPoint = {
  month: string;
  corn: number;
  soybeans: number;
  wheat: number;
};

export type RevenueDataPoint = {
  month: string;
  revenue: number;
  expenses: number;
};
