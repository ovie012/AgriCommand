import { create } from "zustand";
import type { Farm, Field, Crop, LivestockAnimal } from "@/types/farm";
import { mockFarm, mockFields, mockCrops, mockLivestock } from "@/services/mockData";

interface FarmState {
  farm: Farm;
  fields: Field[];
  crops: Crop[];
  livestock: LivestockAnimal[];
  setFarm: (farm: Farm) => void;
  addField: (field: Field) => void;
  updateField: (id: string, updates: Partial<Field>) => void;
  addCrop: (crop: Crop) => void;
  updateCrop: (id: string, updates: Partial<Crop>) => void;
  addAnimal: (animal: LivestockAnimal) => void;
}

export const useFarmStore = create<FarmState>((set) => ({
  farm: mockFarm,
  fields: mockFields,
  crops: mockCrops,
  livestock: mockLivestock,
  setFarm: (farm) => set({ farm }),
  addField: (field) => set((s) => ({ fields: [...s.fields, field] })),
  updateField: (id, updates) =>
    set((s) => ({ fields: s.fields.map((f) => (f.id === id ? { ...f, ...updates } : f)) })),
  addCrop: (crop) => set((s) => ({ crops: [...s.crops, crop] })),
  updateCrop: (id, updates) =>
    set((s) => ({ crops: s.crops.map((c) => (c.id === id ? { ...c, ...updates } : c)) })),
  addAnimal: (animal) => set((s) => ({ livestock: [...s.livestock, animal] })),
}));
