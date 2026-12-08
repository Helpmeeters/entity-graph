import type { HassDeviceEntry, HassEntityEntry } from "./types";

// Mirrors Helpmeeters/area-card classification for primary vs secondary device entities
export const OCCUPANCY_CLASSES = new Set(["occupancy", "motion", "presence", "chair", "bed"]);
export const OPENING_CLASSES = new Set(["door", "window", "opening", "garage_door"]);
export const DIRECT_CLIMATE_CLASSES = new Set([
  "temperature",
  "humidity",
  "illuminance",
  "carbon_dioxide",
  "carbon_monoxide",
  "pm1",
  "pm25",
  "pm10",
  "aqi",
  "volatile_organic_compounds",
  "volatile_organic_compounds_parts",
  "moisture",
]);
export const PRIMARY_DEVICE_DOMAINS = new Set([
  "climate",
  "humidifier",
  "water_heater",
  "light",
  "media_player",
  "camera",
  "switch",
  "cover",
  "lock",
  "alarm_control_panel",
  "vacuum",
  "fan",
  "assist_satellite",
]);
export const JUNK_AUX_DOMAINS = new Set([
  "update",
  "button",
  "number",
  "select",
  "image",
  "remote",
  "ai_task",
  "conversation",
]);
export const TROUBLE_RE =
  /(?:_trouble|_malfunction|_failure|_alert|_not_responding|_not_reachable|_alarm_in_memory|_low_battery|_battery_charging|_smoke_sensor_reset|_keyboard_focus|_overheat_protection|_internal_temperature|_battery_status)(?:_\d+)?$/;

const SECONDARY_TELEMETRY_CLASSES = new Set([
  "power",
  "energy",
  "voltage",
  "current",
  "power_factor",
  "frequency",
  "timestamp",
  "duration",
  "data_rate",
  "data_size",
  "signal_strength",
  "distance",
]);

export function isKioskSatelliteDevice(dev?: HassDeviceEntry | null): boolean {
  return /kiosk[\s_-]*satellite/i.test(dev?.manufacturer || "");
}

export function isPrimaryDeviceEntity(
  eid: string,
  domain: string,
  deviceClass: string | null | undefined,
  reg: HassEntityEntry | undefined,
  _dev: HassDeviceEntry | null | undefined,
  satelliteDevices: Set<string>,
): boolean {
  if (reg?.entity_category === "diagnostic" || reg?.entity_category === "config") return false;
  if (reg?.platform === "bermuda") return false;
  if (eid.includes("led_control") || /^switch\..*_led$/.test(eid)) return false;
  if (reg?.device_id && satelliteDevices.has(reg.device_id)) {
    return domain === "assist_satellite";
  }
  if (PRIMARY_DEVICE_DOMAINS.has(domain)) return true;
  if (domain === "binary_sensor") {
    if (deviceClass && (OCCUPANCY_CLASSES.has(deviceClass) || OPENING_CLASSES.has(deviceClass))) {
      return true;
    }
    return false;
  }
  if (domain === "sensor") {
    if (deviceClass && DIRECT_CLIMATE_CLASSES.has(deviceClass) && !TROUBLE_RE.test(eid)) {
      return true;
    }
    return false;
  }
  return false;
}

export function isSecondaryJunkEntity(
  eid: string,
  domain: string,
  deviceClass: string | null | undefined,
  reg: HassEntityEntry | undefined,
  dev: HassDeviceEntry | null | undefined,
  satelliteDevices: Set<string>,
  devicesWithPrimary: Set<string>,
): boolean {
  if (reg?.entity_category === "diagnostic" || reg?.entity_category === "config") return true;
  if (reg?.platform === "bermuda") return true;
  if (eid.includes("led_control") || /^switch\..*_led$/.test(eid)) return true;
  if (TROUBLE_RE.test(eid)) return true;
  if (reg?.device_id && satelliteDevices.has(reg.device_id) && domain !== "assist_satellite") {
    return true;
  }
  if (JUNK_AUX_DOMAINS.has(domain)) return true;
  if (domain === "sensor" || domain === "binary_sensor") {
    if (deviceClass === "battery") return true;
    if (isPrimaryDeviceEntity(eid, domain, deviceClass, reg, dev, satelliteDevices)) return false;
    if (reg?.device_id && devicesWithPrimary.has(reg.device_id)) return true;
    if (reg?.device_id && SECONDARY_TELEMETRY_CLASSES.has(deviceClass || "")) {
      return true;
    }
    if (reg?.device_id) return true;
  }
  return false;
}
