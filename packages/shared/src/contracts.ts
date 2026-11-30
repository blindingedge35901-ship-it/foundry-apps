/**
 * Stable, dependency-free event contracts shared by Foundry PWAs.
 * Imported data is untrusted: consumers must validate and obtain user approval.
 */

export const CONTRACT_VERSION = 1 as const;

export type AppId = "home-resilience" | "gardening" | "home-energy";
export type QuantityUnit =
  | "g" | "kg" | "oz" | "lb"
  | "ml" | "l" | "tsp" | "tbsp" | "cup"
  | "each" | "bunch" | "jar" | "can" | "container";

export interface EventEnvelope<TType extends string, TPayload> {
  schemaVersion: typeof CONTRACT_VERSION;
  eventId: string;
  eventType: TType;
  createdAt: string;
  sourceApp: AppId;
  payload: TPayload;
}

export interface GardeningHarvestPayload {
  cropName: string;
  cultivar?: string;
  quantity: number;
  unit: QuantityUnit;
  harvestedOn: string;
  storageMethod?: string;
  storageLocation?: string;
  notes?: string;
}

export type GardeningHarvestEvent = EventEnvelope<
  "gardening.harvest-recorded",
  GardeningHarvestPayload
>;

export interface HomeEnergyBackupStatusPayload {
  snapshotAt: string;
  availableEnergy: number;
  availableEnergyUnit: "Wh" | "kWh";
  usableCapacity?: number;
  usableCapacityUnit?: "Wh" | "kWh";
  generationPower?: number;
  generationPowerUnit?: "W" | "kW";
  notes?: string;
}

export type HomeEnergyBackupStatusEvent = EventEnvelope<
  "home-energy.backup-status",
  HomeEnergyBackupStatusPayload
>;

export type FoundryEvent = GardeningHarvestEvent | HomeEnergyBackupStatusEvent;

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const nonEmptyString = (value: unknown, max = 160): value is string =>
  typeof value === "string" && value.trim().length > 0 && value.length <= max;

const isoDate = (value: unknown): value is string =>
  typeof value === "string" &&
  /^\d{4}-\d{2}-\d{2}(T.*)?$/.test(value) &&
  !Number.isNaN(Date.parse(value));

const quantityUnits: readonly string[] = [
  "g", "kg", "oz", "lb", "ml", "l", "tsp", "tbsp", "cup",
  "each", "bunch", "jar", "can", "container",
];

function validEnvelope(value: Record<string, unknown>, source: AppId, type: string): boolean {
  return value.schemaVersion === CONTRACT_VERSION &&
    nonEmptyString(value.eventId, 200) &&
    value.eventType === type &&
    isoDate(value.createdAt) &&
    value.sourceApp === source &&
    isRecord(value.payload);
}

export function isGardeningHarvestEvent(value: unknown): value is GardeningHarvestEvent {
  if (!isRecord(value) || !validEnvelope(value, "gardening", "gardening.harvest-recorded")) {
    return false;
  }
  const p = value.payload as Record<string, unknown>;
  return nonEmptyString(p.cropName, 120) &&
    (p.cultivar === undefined || nonEmptyString(p.cultivar, 120)) &&
    typeof p.quantity === "number" && Number.isFinite(p.quantity) && p.quantity > 0 &&
    typeof p.unit === "string" && quantityUnits.includes(p.unit) &&
    isoDate(p.harvestedOn) &&
    (p.storageMethod === undefined || nonEmptyString(p.storageMethod, 120)) &&
    (p.storageLocation === undefined || nonEmptyString(p.storageLocation, 120)) &&
    (p.notes === undefined || typeof p.notes === "string" && p.notes.length <= 2000);
}

export function isHomeEnergyBackupStatusEvent(
  value: unknown,
): value is HomeEnergyBackupStatusEvent {
  if (!isRecord(value) || !validEnvelope(value, "home-energy", "home-energy.backup-status")) {
    return false;
  }
  const p = value.payload as Record<string, unknown>;
  const energyUnitValid = p.availableEnergyUnit === "Wh" || p.availableEnergyUnit === "kWh";
  const capacityUnitValid = p.usableCapacityUnit === undefined ||
    p.usableCapacityUnit === "Wh" || p.usableCapacityUnit === "kWh";
  const powerUnitValid = p.generationPowerUnit === undefined ||
    p.generationPowerUnit === "W" || p.generationPowerUnit === "kW";
  const optionalNumberValid = (n: unknown) =>
    n === undefined || typeof n === "number" && Number.isFinite(n) && n >= 0;

  return isoDate(p.snapshotAt) &&
    typeof p.availableEnergy === "number" && Number.isFinite(p.availableEnergy) &&
    p.availableEnergy >= 0 && energyUnitValid &&
    optionalNumberValid(p.usableCapacity) && capacityUnitValid &&
    optionalNumberValid(p.generationPower) && powerUnitValid &&
    (p.notes === undefined || typeof p.notes === "string" && p.notes.length <= 2000);
}

/**
 * Returns true when this event ID has already been imported.
 * The caller owns persistence of the IDs and must save the ID atomically
 * with the resulting pantry or energy record.
 */
export function wasEventImported(eventId: string, importedEventIds: ReadonlySet<string>): boolean {
  return importedEventIds.has(eventId);
}
