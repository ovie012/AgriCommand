import type {
  Farm, Field, Crop, LivestockAnimal, WeatherData, InventoryItem,
  FinanceRecord, Activity, Notification, MarketProduct, IrrigationZone,
  PestIncident, CropYieldDataPoint, RevenueDataPoint,
} from "@/types/farm";

export const mockFarm: Farm = {
  id: "farm-001",
  name: "Legend & Bhi Farm",
  location: "Epe Farm Cluster, lagos",
  size: 450,
  sizeUnit: "acres",
  totalFields: 6,
  activeCrops: 8,
  livestockCount: 124,
  healthScore: 87,
  createdAt: "2021-03-15",
};

export const mockFields: Field[] = [
  { id: "f1", name: "North Pasture", size: 120, sizeUnit: "acres", cropType: "Corn", soilType: "Loam", irrigationStatus: "active", status: "planted" },
  { id: "f2", name: "South Field", size: 95, sizeUnit: "acres", cropType: "Soybeans", soilType: "Clay Loam", irrigationStatus: "active", status: "planted" },
  { id: "f3", name: "East Orchard", size: 40, sizeUnit: "acres", cropType: "Apples", soilType: "Sandy Loam", irrigationStatus: "scheduled", status: "harvesting" },
  { id: "f4", name: "West Vineyard", size: 30, sizeUnit: "acres", cropType: "Grapes", soilType: "Sandy", irrigationStatus: "active", status: "planted" },
  { id: "f5", name: "Central Garden", size: 15, sizeUnit: "acres", cropType: "Tomatoes", soilType: "Loam", irrigationStatus: "active", status: "planted" },
  { id: "f6", name: "River Bottom", size: 150, sizeUnit: "acres", cropType: "Wheat", soilType: "Silt Loam", irrigationStatus: "inactive", status: "fallow" },
];

export const mockCrops: Crop[] = [
  { id: "c1", name: "Corn", fieldId: "f1", fieldName: "North Pasture", plantedDate: "2025-04-10", expectedHarvest: "2025-09-15", growthStage: "flowering", healthStatus: "healthy", progress: 68, estimatedYield: 180, yieldUnit: "bu/acre" },
  { id: "c2", name: "Soybeans", fieldId: "f2", fieldName: "South Field", plantedDate: "2025-05-01", expectedHarvest: "2025-10-01", growthStage: "vegetative", healthStatus: "healthy", progress: 45, estimatedYield: 52, yieldUnit: "bu/acre" },
  { id: "c3", name: "Apples", fieldId: "f3", fieldName: "East Orchard", plantedDate: "2023-03-20", expectedHarvest: "2025-09-01", growthStage: "fruiting", healthStatus: "warning", progress: 82, estimatedYield: 400, yieldUnit: "bushels" },
  { id: "c4", name: "Grapes", fieldId: "f4", fieldName: "West Vineyard", plantedDate: "2024-04-05", expectedHarvest: "2025-08-20", growthStage: "fruiting", healthStatus: "healthy", progress: 75, estimatedYield: 8, yieldUnit: "tons/acre" },
  { id: "c5", name: "Tomatoes", fieldId: "f5", fieldName: "Central Garden", plantedDate: "2025-05-15", expectedHarvest: "2025-08-15", growthStage: "flowering", healthStatus: "healthy", progress: 55, estimatedYield: 30, yieldUnit: "tons" },
  { id: "c6", name: "Wheat", fieldId: "f6", fieldName: "River Bottom", plantedDate: "2024-10-01", expectedHarvest: "2025-07-01", growthStage: "harvest-ready", healthStatus: "healthy", progress: 95, estimatedYield: 55, yieldUnit: "bu/acre" },
  { id: "c7", name: "Alfalfa", fieldId: "f1", fieldName: "North Pasture", plantedDate: "2025-03-15", expectedHarvest: "2025-06-20", growthStage: "vegetative", healthStatus: "healthy", progress: 40, estimatedYield: 4, yieldUnit: "tons/acre" },
  { id: "c8", name: "Sunflowers", fieldId: "f2", fieldName: "South Field", plantedDate: "2025-05-20", expectedHarvest: "2025-09-25", growthStage: "seedling", healthStatus: "healthy", progress: 20, estimatedYield: 1800, yieldUnit: "lbs/acre" },
];

export const mockLivestock: LivestockAnimal[] = [
  { id: "l1", tag: "HF-001", type: "Cattle", breed: "Holstein Friesian", age: 4, weight: 680, healthStatus: "healthy", lastCheckup: "2025-06-10", group: "Dairy" },
  { id: "l2", tag: "HF-002", type: "Cattle", breed: "Holstein Friesian", age: 3, weight: 650, healthStatus: "healthy", lastCheckup: "2025-06-10", group: "Dairy" },
  { id: "l3", tag: "HR-001", type: "Cattle", breed: "Hereford", age: 2, weight: 520, healthStatus: "under-treatment", lastCheckup: "2025-06-20", group: "Beef" },
  { id: "l4", tag: "DS-001", type: "Sheep", breed: "Dorper", age: 2, weight: 85, healthStatus: "healthy", lastCheckup: "2025-06-05", group: "Wool" },
  { id: "l5", tag: "DS-002", type: "Sheep", breed: "Dorper", age: 1, weight: 60, healthStatus: "healthy", lastCheckup: "2025-06-05", group: "Wool" },
  { id: "l6", tag: "BP-001", type: "Pig", breed: "Berkshire", age: 1, weight: 110, healthStatus: "healthy", lastCheckup: "2025-06-15", group: "Pork" },
  { id: "l7", tag: "BP-002", type: "Pig", breed: "Berkshire", age: 1, weight: 105, healthStatus: "sick", lastCheckup: "2025-06-22", group: "Pork" },
  { id: "l8", tag: "RIR-001", type: "Poultry", breed: "Rhode Island Red", age: 1, weight: 3.5, healthStatus: "healthy", lastCheckup: "2025-06-01", group: "Eggs" },
];

export const mockWeather: WeatherData = {
  temperature: 72,
  humidity: 65,
  windSpeed: 8,
  condition: "Partly Cloudy",
  rainProbability: 30,
  uvIndex: 6,
  forecast: [
    { day: "Mon", high: 75, low: 58, condition: "Sunny", rainProbability: 10 },
    { day: "Tue", high: 73, low: 56, condition: "Partly Cloudy", rainProbability: 25 },
    { day: "Wed", high: 68, low: 52, condition: "Rainy", rainProbability: 80 },
    { day: "Thu", high: 65, low: 50, condition: "Rainy", rainProbability: 70 },
    { day: "Fri", high: 70, low: 54, condition: "Cloudy", rainProbability: 40 },
    { day: "Sat", high: 74, low: 57, condition: "Sunny", rainProbability: 5 },
    { day: "Sun", high: 76, low: 59, condition: "Sunny", rainProbability: 5 },
  ],
};

export const mockInventory: InventoryItem[] = [
  { id: "inv1", name: "Corn Seeds", category: "seeds", quantity: 500, unit: "lbs", minStock: 200, supplier: "AgriSupply Co.", lastRestocked: "2025-03-01" },
  { id: "inv2", name: "Soybean Seeds", category: "seeds", quantity: 350, unit: "lbs", minStock: 150, supplier: "AgriSupply Co.", lastRestocked: "2025-04-10" },
  { id: "inv3", name: "NPK Fertilizer", category: "fertilizer", quantity: 80, unit: "bags", minStock: 30, supplier: "FertilGrow", lastRestocked: "2025-05-15" },
  { id: "inv4", name: "Urea", category: "fertilizer", quantity: 45, unit: "bags", minStock: 20, supplier: "FertilGrow", lastRestocked: "2025-05-15" },
  { id: "inv5", name: "Pesticide Spray", category: "pesticide", quantity: 25, unit: "liters", minStock: 10, supplier: "CropGuard", lastRestocked: "2025-06-01" },
  { id: "inv6", name: "Tractor Fuel", category: "equipment", quantity: 200, unit: "gallons", minStock: 50, supplier: "FuelDirect", lastRestocked: "2025-06-10" },
  { id: "inv7", name: "Drip Tape", category: "equipment", quantity: 12, unit: "rolls", minStock: 5, supplier: "IrriTech", lastRestocked: "2025-04-20" },
  { id: "inv8", name: "Herbicide", category: "pesticide", quantity: 8, unit: "liters", minStock: 10, supplier: "CropGuard", lastRestocked: "2025-05-20" },
];

export const mockFinance: FinanceRecord[] = [
  { id: "fin1", type: "income", category: "Crop Sales", amount: 45000, date: "2025-06-15", description: "Wheat harvest sale" },
  { id: "fin2", type: "expense", category: "Seeds", amount: 8500, date: "2025-03-10", description: "Spring planting seeds" },
  { id: "fin3", type: "expense", category: "Fertilizer", amount: 6200, date: "2025-04-05", description: "NPK and Urea purchase" },
  { id: "fin4", type: "income", category: "Livestock", amount: 12000, date: "2025-05-20", description: "Dairy milk sales" },
  { id: "fin5", type: "expense", category: "Equipment", amount: 3500, date: "2025-05-01", description: "Irrigation parts" },
  { id: "fin6", type: "expense", category: "Labor", amount: 15000, date: "2025-06-01", description: "Monthly labor wages" },
  { id: "fin7", type: "income", category: "Crop Sales", amount: 22000, date: "2025-06-20", description: "Tomato wholesale" },
  { id: "fin8", type: "expense", category: "Fuel", amount: 2800, date: "2025-06-10", description: "Diesel and gasoline" },
];

export const mockActivities: Activity[] = [
  { id: "a1", type: "harvest", description: "Wheat harvest completed on River Bottom field", timestamp: "2025-06-22T14:30:00" },
  { id: "a2", type: "irrigation", description: "Drip irrigation activated on Central Garden", timestamp: "2025-06-22T08:00:00" },
  { id: "a3", type: "alert", description: "Low stock alert: Herbicide below minimum threshold", timestamp: "2025-06-21T16:45:00" },
  { id: "a4", type: "livestock", description: "Veterinary checkup completed for Berkshire pigs", timestamp: "2025-06-21T10:15:00" },
  { id: "a5", type: "planting", description: "Sunflower seeds planted on South Field", timestamp: "2025-06-20T07:30:00" },
  { id: "a6", type: "finance", description: "Payment received: $22,000 from tomato wholesale", timestamp: "2025-06-20T15:00:00" },
  { id: "a7", type: "alert", description: "Weather alert: Heavy rain expected Wednesday", timestamp: "2025-06-19T18:00:00" },
  { id: "a8", type: "irrigation", description: "Sprinkler system maintenance on North Pasture", timestamp: "2025-06-19T09:00:00" },
];

export const mockNotifications: Notification[] = [
  { id: "n1", title: "Weather Alert", message: "Heavy rain expected Wednesday - consider adjusting irrigation", type: "warning", read: false, timestamp: "2025-06-22T18:00:00" },
  { id: "n2", title: "Low Inventory", message: "Herbicide stock is below minimum threshold", type: "error", read: false, timestamp: "2025-06-21T16:45:00" },
  { id: "n3", title: "Harvest Ready", message: "Wheat on River Bottom is ready for harvest", type: "success", read: true, timestamp: "2025-06-20T08:00:00" },
  { id: "n4", title: "Livestock Health", message: "Berkshire pig BP-002 requires veterinary attention", type: "warning", read: false, timestamp: "2025-06-20T10:00:00" },
];

export const mockMarketProducts: MarketProduct[] = [
  { id: "mp1", name: "Organic Wheat", category: "Grains", price: 7.50, unit: "bushel", quantity: 2000, status: "listed", listedDate: "2025-06-15" },
  { id: "mp2", name: "Fresh Tomatoes", category: "Vegetables", price: 2.80, unit: "lb", quantity: 500, status: "listed", listedDate: "2025-06-18" },
  { id: "mp3", name: "Raw Milk", category: "Dairy", price: 5.00, unit: "gallon", quantity: 100, status: "pending", listedDate: "2025-06-20" },
  { id: "mp4", name: "Apples", category: "Fruits", price: 3.20, unit: "lb", quantity: 800, status: "sold", listedDate: "2025-06-10" },
  { id: "mp5", name: "Grape Juice", category: "Beverages", price: 12.00, unit: "bottle", quantity: 200, status: "listed", listedDate: "2025-06-22" },
];

export const mockIrrigationZones: IrrigationZone[] = [
  { id: "iz1", name: "Zone A - Drip", fieldName: "North Pasture", status: "active", waterUsage: 1250, lastRun: "2025-06-22T06:00:00", nextScheduled: "2025-06-23T06:00:00", method: "Drip" },
  { id: "iz2", name: "Zone B - Sprinkler", fieldName: "South Field", status: "active", waterUsage: 2100, lastRun: "2025-06-22T05:30:00", nextScheduled: "2025-06-23T05:30:00", method: "Sprinkler" },
  { id: "iz3", name: "Zone C - Drip", fieldName: "Central Garden", status: "scheduled", waterUsage: 450, lastRun: "2025-06-21T07:00:00", nextScheduled: "2025-06-22T19:00:00", method: "Drip" },
  { id: "iz4", name: "Zone D - Flood", fieldName: "River Bottom", status: "inactive", waterUsage: 0, lastRun: "2025-06-15T06:00:00", nextScheduled: "N/A", method: "Flood" },
  { id: "iz5", name: "Zone E - Drip", fieldName: "West Vineyard", status: "active", waterUsage: 680, lastRun: "2025-06-22T06:30:00", nextScheduled: "2025-06-23T06:30:00", method: "Drip" },
];

export const mockPestIncidents: PestIncident[] = [
  { id: "pi1", cropName: "Apples", fieldName: "East Orchard", pestType: "Apple Scab", severity: "medium", detectedDate: "2025-06-18", status: "treated", aiConfidence: 92 },
  { id: "pi2", cropName: "Tomatoes", fieldName: "Central Garden", pestType: "Aphids", severity: "low", detectedDate: "2025-06-20", status: "active", aiConfidence: 88 },
  { id: "pi3", cropName: "Corn", fieldName: "North Pasture", pestType: "Corn Borer", severity: "high", detectedDate: "2025-06-15", status: "treated", aiConfidence: 95 },
  { id: "pi4", cropName: "Grapes", fieldName: "West Vineyard", pestType: "Powdery Mildew", severity: "low", detectedDate: "2025-06-21", status: "active", aiConfidence: 78 },
];

export const cropYieldData: CropYieldDataPoint[] = [
  { month: "Jan", corn: 0, soybeans: 0, wheat: 10 },
  { month: "Feb", corn: 0, soybeans: 0, wheat: 15 },
  { month: "Mar", corn: 5, soybeans: 0, wheat: 25 },
  { month: "Apr", corn: 15, soybeans: 5, wheat: 35 },
  { month: "May", corn: 30, soybeans: 15, wheat: 45 },
  { month: "Jun", corn: 55, soybeans: 30, wheat: 55 },
  { month: "Jul", corn: 80, soybeans: 45, wheat: 52 },
  { month: "Aug", corn: 120, soybeans: 38, wheat: 0 },
  { month: "Sep", corn: 175, soybeans: 50, wheat: 0 },
  { month: "Oct", corn: 180, soybeans: 52, wheat: 5 },
  { month: "Nov", corn: 0, soybeans: 0, wheat: 8 },
  { month: "Dec", corn: 0, soybeans: 0, wheat: 10 },
];

export const revenueData: RevenueDataPoint[] = [
  { month: "Jan", revenue: 8000, expenses: 12000 },
  { month: "Feb", revenue: 6000, expenses: 10000 },
  { month: "Mar", revenue: 9500, expenses: 15000 },
  { month: "Apr", revenue: 12000, expenses: 14000 },
  { month: "May", revenue: 18000, expenses: 16000 },
  { month: "Jun", revenue: 45000, expenses: 18000 },
  { month: "Jul", revenue: 55000, expenses: 15000 },
  { month: "Aug", revenue: 62000, expenses: 14000 },
  { month: "Sep", revenue: 48000, expenses: 12000 },
  { month: "Oct", revenue: 35000, expenses: 10000 },
  { month: "Nov", revenue: 15000, expenses: 9000 },
  { month: "Dec", revenue: 10000, expenses: 8000 },
];
