export type ServerStatus = "online" | "offline" | "restarting";
export type ServerType = "app" | "database" | "service";

export interface LogLine {
  id: number;
  time: string;
  level: "INFO" | "READY" | "WARN" | "ERROR" | "CMD" | "STDOUT" | "STDERR";
  message: string;
}

export interface EnvVar {
  id: string;
  key: string;
  value: string;
}

export interface BackupEntry {
  id: string;
  name: string;
  createdAt: string;
  sizeBytes: number;
  sizeLabel: string;
}

export interface DeploymentSummary {
  id: string;
  name: string;
  type: ServerType;
  runtime: string;
  status: ServerStatus;
  pid: number | null;
  ramMB: number;
  ramUsedMB: number;
  cpuPercent: number;
  cpuUsedPercent: number;
  storageGB: number;
  storageUsedBytes: number;
  storageUsedLabel: string;
  startupCmd: string;
  startedAt: number | null;
  uptime: string;
  createdAt: string;
  env: EnvVar[];
  backups: BackupEntry[];
  fileCount: number;
}

export interface FileItem {
  name: string;
  path: string;
  isDir: boolean;
  sizeBytes: number;
  sizeLabel: string;
  modifiedAt: string;
  childCount?: number;
}

export const POOL_LIMITS = {
  ramMB: 4096,
  cpuPercent: 200,
  storageGB: 30,
  slots: 12,
};

export function formatBytes(bytes: number): string {
  if (bytes <= 0) return "0 B";
  const units = ["B", "KB", "MB", "GB"];
  const idx = Math.min(units.length - 1, Math.floor(Math.log(bytes) / Math.log(1024)));
  const val = bytes / Math.pow(1024, idx);
  return `${val < 10 && idx > 0 ? val.toFixed(1) : Math.round(val)} ${units[idx]}`;
}

export function formatUptime(startedAt: number | null): string {
  if (!startedAt) return "—";
  const sec = Math.max(0, Math.floor((Date.now() - startedAt) / 1000));
  const d = Math.floor(sec / 86400);
  const h = Math.floor((sec % 86400) / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  if (d > 0) return `${d}d ${String(h).padStart(2, "0")}h ${String(m).padStart(2, "0")}m`;
  if (h > 0) return `${h}h ${String(m).padStart(2, "0")}m ${String(s).padStart(2, "0")}s`;
  return `${m}m ${String(s).padStart(2, "0")}s`;
}
