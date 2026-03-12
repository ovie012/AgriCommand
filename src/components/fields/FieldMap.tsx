import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { useFarmStore } from "@/store/farmStore";
import { cn } from "@/lib/utils";
import type { Field } from "@/types/farm";

const statusColors: Record<string, string> = {
  planted: "#22c55e",
  fallow: "#6b7280",
  harvesting: "#f59e0b",
  preparing: "#3b82f6",
};

// Field polygon coordinates (simulated around central Lagos)
const fieldPolygons: Record<string, [number, number][]> = {
  // Epe farm cluster
  f1: [[6.5800, 3.9800], [6.5800, 3.9950], [6.5650, 3.9950], [6.5650, 3.9800],],

  // Epe East farm
  f2: [[6.5700, 4.0200], [6.5700, 4.0350], [6.5550, 4.0350], [6.5550, 4.0200],],

  // Ikorodu farm belt
  f3: [[6.6500, 3.5200], [6.6500, 3.5400], [6.6350, 3.5400], [6.6350, 3.5200],],

  // Imota agricultural zone
  f4: [[6.6800, 3.6000], [6.6800, 3.6200], [6.6650, 3.6200], [6.6650, 3.6000],],

  // Badagry farm land
  f5: [[6.4300, 2.8800], [6.4300, 2.9050], [6.4100, 2.9050], [6.4100, 2.8800],],

  // Ojo outskirts farm
  f6: [[6.4700, 3.1500], [6.4700, 3.1700], [6.4550, 3.1700], [6.4550, 3.1500],],
};

interface FieldMapProps {
  onFieldSelect?: (field: Field | null) => void;
  selectedFieldId?: string | null;
  height?: string;
  enableDrawing?: boolean;
}

export default function FieldMap({
  onFieldSelect,
  selectedFieldId,
  height = "400px",
  enableDrawing = false,
}: FieldMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const polygonLayersRef = useRef<Map<string, L.Polygon>>(new Map());
  const { fields } = useFarmStore();
  const [isDrawing, setIsDrawing] = useState(false);
  const [drawPoints, setDrawPoints] = useState<[number, number][]>([]);
  const drawLayerRef = useRef<L.Polygon | null>(null);

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    const map = L.map(mapRef.current, {
      center: [6.5244, 3.3792], // Centered on Lagos
      zoom: 8,
      zoomControl: true,
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 19,
    }).addTo(map);

    mapInstanceRef.current = map;

    // Add field polygons
    fields.forEach((field) => {
      const coords = fieldPolygons[field.id];
      if (!coords) return;

      const polygon = L.polygon(coords, {
        color: statusColors[field.status] || "#22c55e",
        fillOpacity: 0.3,
        weight: 2,
      }).addTo(map);

      polygon.bindPopup(`
        <div style="font-family: system-ui; font-size: 13px;">
          <strong>${field.name}</strong><br/>
          Crop: ${field.cropType}<br/>
          Size: ${field.size} ${field.sizeUnit}<br/>
          Soil: ${field.soilType}<br/>
          Status: ${field.status}<br/>
          Irrigation: ${field.irrigationStatus}
        </div>
      `);

      polygon.on("click", () => {
        onFieldSelect?.(field);
      });

      polygonLayersRef.current.set(field.id, polygon);
    });

    // Drawing handler
    if (enableDrawing) {
      map.on("click", (e: L.LeafletMouseEvent) => {
        if (!isDrawing) return;
        setDrawPoints((prev) => [...prev, [e.latlng.lat, e.latlng.lng]]);
      });
    }

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  // Highlight selected field
  useEffect(() => {
    polygonLayersRef.current.forEach((polygon, id) => {
      const field = fields.find((f) => f.id === id);
      if (!field) return;
      if (id === selectedFieldId) {
        polygon.setStyle({ weight: 4, fillOpacity: 0.5 });
      } else {
        polygon.setStyle({
          weight: 2,
          fillOpacity: 0.3,
          color: statusColors[field.status] || "#22c55e",
        });
      }
    });
  }, [selectedFieldId, fields]);

  // Update drawing polygon
  useEffect(() => {
    if (!mapInstanceRef.current) return;
    if (drawLayerRef.current) {
      mapInstanceRef.current.removeLayer(drawLayerRef.current);
    }
    if (drawPoints.length >= 2) {
      drawLayerRef.current = L.polygon(drawPoints, {
        color: "#3b82f6",
        fillOpacity: 0.2,
        weight: 2,
        dashArray: "5 5",
      }).addTo(mapInstanceRef.current);
    }
  }, [drawPoints]);

  const handleToggleDrawing = () => {
    if (isDrawing) {
      // Finish drawing
      setIsDrawing(false);
      if (drawPoints.length >= 3) {
        // Drawing completed - in a real app you'd save these coordinates
        console.log("New field polygon:", drawPoints);
      }
      setDrawPoints([]);
      if (drawLayerRef.current && mapInstanceRef.current) {
        mapInstanceRef.current.removeLayer(drawLayerRef.current);
        drawLayerRef.current = null;
      }
    } else {
      setIsDrawing(true);
      setDrawPoints([]);
    }
  };

  return (
    <div className="relative">
      {enableDrawing && (
        <div className="absolute right-3 top-3 z-20 flex gap-2">
          <button
            onClick={handleToggleDrawing}
            className={cn(
              "rounded-md px-3 py-1.5 text-xs font-medium shadow-sm",
              isDrawing
                ? "bg-destructive text-destructive-foreground"
                : "bg-primary text-primary-foreground"
            )}
          >
            {isDrawing ? "Finish Drawing" : "Draw Field"}
          </button>
          {isDrawing && drawPoints.length > 0 && (
            <button
              onClick={() => {
                setDrawPoints([]);
                if (drawLayerRef.current && mapInstanceRef.current) {
                  mapInstanceRef.current.removeLayer(drawLayerRef.current);
                  drawLayerRef.current = null;
                }
              }}
              className="rounded-md bg-muted px-3 py-1.5 text-xs font-medium text-muted-foreground shadow-sm"
            >
              Clear
            </button>
          )}
        </div>
      )}
      <div ref={mapRef} style={{ height }} className="rounded-lg z-0" />
    </div>
  );
}
