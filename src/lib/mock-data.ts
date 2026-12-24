export type ServerStatus = "online" | "offline" | "restarting";
export type ServerType = "app" | "database" | "service";

export interface LogLine {
  time: string;
  level: "INFO" | "READY" | "WARN" | "ERROR" | "CMD";
  message: string;
}

export interface FileEntry {
  name: string;
  size: string;
  content: string;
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
  size: string;
}

export interface Deployment {
  id: string;
  name: string;
  type: ServerType;
  runtime: string;
  status: ServerStatus;
  ramMB: number;
  ramUsedMB: number;
  cpuPercent: number;
  cpuUsedPercent: number;
  storageGB: number;
  storageUsedGB: number;
  address: string;
  startupCmd: string;
  uptime: string;
  logs: LogLine[];
  files: FileEntry[];
  env: EnvVar[];
  backups: BackupEntry[];
}

export const POOL_LIMITS = {
  ramMB: 4096,
  cpuPercent: 200,
  storageGB: 30,
  slots: 8,
};

export const INITIAL_DEPLOYMENTS: Deployment[] = [
  {
    id: "srv-discord-mod",
    name: "NovaGuard Discord Bot",
    type: "app",
    runtime: "Node.js 22",
    status: "online",
    ramMB: 1024,
    ramUsedMB: 342,
    cpuPercent: 50,
    cpuUsedPercent: 18,
    storageGB: 5,
    storageUsedGB: 1.4,
    address: "eu-01.novahost.dev:25014",
    startupCmd: "node index.js",
    uptime: "14d 06h 22m",
    logs: [
      { time: "08:40:12", level: "INFO", message: "Pulling environment variables from vault..." },
      { time: "08:40:13", level: "INFO", message: "Starting runtime Node.js v22.18.0 (container #ng-01)" },
      { time: "08:40:14", level: "INFO", message: "Registered 28 slash commands globally." },
      { time: "08:40:15", level: "READY", message: "Logged in as NovaGuard#4821 — Serving 42 guilds." },
      { time: "08:45:02", level: "INFO", message: "Heartbeat OK • WebSocket ping: 19ms" },
    ],
    files: [
      {
        name: "index.js",
        size: "2.4 KB",
        content: `import { Client, GatewayIntentBits } from 'discord.js';\nimport 'dotenv/config';\n\nconst client = new Client({\n  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages],\n});\n\nclient.once('ready', () => {\n  console.log(\`Logged in as \${client.user.tag}\`);\n});\n\nclient.login(process.env.DISCORD_TOKEN);`,
      },
      {
        name: "package.json",
        size: "0.4 KB",
        content: `{\n  "name": "novaguard-bot",\n  "version": "2.1.0",\n  "type": "module",\n  "main": "index.js",\n  "dependencies": {\n    "discord.js": "^14.16.3",\n    "dotenv": "^16.4.5"\n  }\n}`,
      },
      {
        name: "config.json",
        size: "0.2 KB",
        content: `{\n  "prefix": "!",\n  "antiSpam": true,\n  "logChannel": "mod-logs"\n}`,
      },
    ],
    env: [
      { id: "e1", key: "DISCORD_TOKEN", value: "MTAxOTc2...demo-secret-key" },
      { id: "e2", key: "NODE_ENV", value: "production" },
      { id: "e3", key: "GUILD_ID", value: "1084920384712" },
    ],
    backups: [
      { id: "b1", name: "auto-daily-2026-12-24", createdAt: "2026-12-24 03:00", size: "184 MB" },
      { id: "b2", name: "before-v2-upgrade", createdAt: "2026-12-21 19:15", size: "162 MB" },
    ],
  },
  {
    id: "srv-tg-ai",
    name: "Telegram Support Bot",
    type: "app",
    runtime: "Python 3.12",
    status: "online",
    ramMB: 512,
    ramUsedMB: 198,
    cpuPercent: 40,
    cpuUsedPercent: 11,
    storageGB: 3,
    storageUsedGB: 0.7,
    address: "eu-01.novahost.dev:25021",
    startupCmd: "python main.py",
    uptime: "9d 18h 05m",
    logs: [
      { time: "07:12:04", level: "INFO", message: "Booting Python 3.12 virtual environment..." },
      { time: "07:12:06", level: "INFO", message: "Connecting to PostgreSQL primary pool..." },
      { time: "07:12:07", level: "READY", message: "aiogram polling started for @NovaSupportBot" },
      { time: "08:15:30", level: "WARN", message: "Rate limit approached for chat_id 8841290 (retried OK)" },
    ],
    files: [
      {
        name: "main.py",
        size: "1.8 KB",
        content: `import os\nimport asyncio\nfrom aiogram import Bot, Dispatcher\n\nbot = Bot(token=os.getenv("TELEGRAM_TOKEN"))\ndp = Dispatcher()\n\nasync def main():\n    print("Polling started...")\n    await dp.start_polling(bot)\n\nif __name__ == "__main__":\n    asyncio.run(main())`,
      },
      {
        name: "requirements.txt",
        size: "0.1 KB",
        content: `aiogram==3.15.0\npython-dotenv==1.0.1\nasyncpg==0.30.0`,
      },
    ],
    env: [
      { id: "e4", key: "TELEGRAM_TOKEN", value: "7482910:AAH...demo-token" },
      { id: "e5", key: "LOG_LEVEL", value: "INFO" },
    ],
    backups: [
      { id: "b3", name: "auto-daily-2026-12-24", createdAt: "2026-12-24 03:05", size: "94 MB" },
    ],
  },
  {
    id: "srv-pg-main",
    name: "Production PostgreSQL",
    type: "database",
    runtime: "PostgreSQL 16",
    status: "online",
    ramMB: 1024,
    ramUsedMB: 410,
    cpuPercent: 50,
    cpuUsedPercent: 14,
    storageGB: 10,
    storageUsedGB: 3.8,
    address: "db-eu.novahost.dev:5432",
    startupCmd: "postgres -D /var/lib/postgresql/data",
    uptime: "41d 02h 11m",
    logs: [
      { time: "00:00:01", level: "INFO", message: "Automated checkpoint complete (wrote 142 buffers)" },
      { time: "03:00:00", level: "READY", message: "Daily encrypted snapshot uploaded to object storage." },
      { time: "08:50:19", level: "INFO", message: "Active connections: 14 / 100" },
    ],
    files: [
      {
        name: "postgresql.conf",
        size: "0.6 KB",
        content: `max_connections = 100\nshared_buffers = 256MB\nwork_mem = 8MB\nssl = on`,
      },
    ],
    env: [
      { id: "e6", key: "POSTGRES_USER", value: "novahost_admin" },
      { id: "e7", key: "POSTGRES_PASSWORD", value: "pg_demo_99xK2" },
      { id: "e8", key: "POSTGRES_DB", value: "bots_prod" },
    ],
    backups: [
      { id: "b4", name: "pg-snapshot-2026-12-24", createdAt: "2026-12-24 03:00", size: "1.2 GB" },
    ],
  },
  {
    id: "srv-lavalink",
    name: "Lavalink Audio Node",
    type: "service",
    runtime: "Lavalink v4",
    status: "offline",
    ramMB: 512,
    ramUsedMB: 0,
    cpuPercent: 30,
    cpuUsedPercent: 0,
    storageGB: 2,
    storageUsedGB: 0.4,
    address: "eu-02.novahost.dev:2333",
    startupCmd: "java -jar Lavalink.jar",
    uptime: "—",
    logs: [
      { time: "22:14:09", level: "INFO", message: "Shutdown signal received (SIGTERM)." },
      { time: "22:14:10", level: "WARN", message: "Container stopped by user." },
    ],
    files: [
      {
        name: "application.yml",
        size: "0.5 KB",
        content: `server:\n  port: 2333\n  address: 0.0.0.0\nlavalink:\n  server:\n    password: "youshallnotpass"`,
      },
    ],
    env: [{ id: "e9", key: "JAVA_OPTS", value: "-Xmx400m" }],
    backups: [],
  },
];
