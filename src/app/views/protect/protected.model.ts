export enum ProxyType {
  Socks5 = 'Socks5',
  Http = 'Http'
}

export enum BrowserType {
  Chrome = 'Chrome',
  Edge = 'Edge'
}

export enum JobState {
  Wait = 'Wait',
  InProgress = 'InProgress',
  Completed = 'Completed',
  Closed = 'Closed'
}

export enum StageType {
  Navigate = 'Navigate',
  Wait = 'Wait',
  Touch = 'Touch',
  Enter = 'Enter',
  Command = 'Command',
  Scroll = 'Scroll',
  Router = 'Router',
  Switcher = 'Switcher',
  NewTab = 'NewTab',
  CloseTab = 'CloseTab',
  Store = 'Store',
  Script = 'Script',
  Broadcast = 'Broadcast'
}

export enum WaitType {
  SpecificTime = 'SpecificTime',
  LoadElement = 'LoadElement'
}

export enum TouchType {
  Once = 'Once',
  Util = 'Util'
}

export enum ScrollType {
  DeltaFromViewport = 'DeltaFromViewport',
  DeltaFromCurrent = 'DeltaFromCurrent',
  ToElement = 'ToElement'
}

export enum StoreType {
  Text = 'Text',
  Image = 'Image',
  Video = 'Video',
  File = 'File'
}

export enum BroadcastType {
  Dashboard = 'Dashboard',
  Telegram = 'Telegram',
  Email = 'Email'
}

export enum SelectorType {
  CssQuery = 'CssQuery',
  XPath = 'XPath',
  Text = 'Text'
}

export enum CommandKey {
  Cancel = 57345,
  Enter = 57351,
  Pause = 57355,
  Esc = 57356,
  PgUp = 57358,
  PgDown = 57359,
  End = 57360,
  Home = 57361,
  Left = 57362,
  Up = 57363,
  Right = 57364,
  Down = 57365,
  Num0 = 57370,
  Num1 = 57371,
  Num2 = 57372,
  Num3 = 57373,
  Num4 = 57374,
  Num5 = 57375,
  Num6 = 57376,
  Num7 = 57377,
  Num8 = 57378,
  Num9 = 57379,
  Tab = 57348,
  Del = 57367,
  Ctrl = 57353,
  Shift = 57352,
  Alt = 57354,
  F1 = 57393,
  F2 = 57394,
  F3 = 57395,
  F4 = 57396,
  F5 = 57397,
}

export type TerminalRequest = 'Open' | 'Close' | 'Stop' | 'Restart' | 'Fade';

export enum ProtectedEvent {
  loadClientProcessEvent = 'LoadClientProcessEvent',
  loadDeviceProcessEvent = 'LoadDeviceProcessEvent',
  loadedClientProcessEvent = 'LoadedClientProcessEvent',
  loadedDeviceProcessEvent = 'LoadedDeviceProcessEvent',
};

export interface IBaseEntity {
  id?: string;
  createdAt?: Date;
  lastModified?: Date;
}

export interface IProxy extends IBaseEntity {
  type: ProxyType;
  host: string;
  port: number;
  userName: string;
  password: string;
}

export interface IProfile extends IBaseEntity {
  name: string;
  browserId: string;
  extensions: string[];
  proxyId: string;
  lastUsed: Date;
}

export interface IProfileDetail extends IProfile {
  proxy: IProxy;
  state: string;
}

export interface IProfileStack extends IProfileDetail {
  isOpening: boolean;
  isRunning: boolean;
  isFading: boolean;
  jobName: string;
  executedCount: string;
}

export interface IExtension extends IBaseEntity {
  name: string;
  identity: string;
}

export interface IClient extends IBaseEntity {
  name: string;
  address: string;
  ownerId: string;
  productKey: string;
  driverLocation?: string;
  appLocation?: string;
  appDataLocation?: string;
  browserAppPath?: string;
  driverAppPath?: string;
  createdAt: Date;
  lastModified: Date;
}

export interface IDevice extends IBaseEntity {
  clientId: string;
  name: string;
  isMobile: boolean;
  arguments: string;
}

export interface IClientProcess {
  clientId: string;
  clientName: string;
  processId: number;
  connectionId: string;
}

export interface IDeviceProcess {
  clientId: string;
  clientName: string;
  deviceName: string;
  processId: number;
  connectionId: string;
}

export interface IClientConnection {
  source: string;
  clientName: string;
  deviceName: string;
  networkAddress: string;
  type: 'Client' | 'Device' | 'Other';
}

export interface ISingalConnection {
  [key: string]: IClientConnection;
}

export interface IConnection {
  output: string;
  input: string;
  node: string;
}

export interface ISelector {
  type: SelectorType;
  value: string;
}

// Define the base Stage model
export interface Stage {
  id: string | number;
  hash: string;
  name: string;
  type: string;
  inputs: Record<string, IConnection[]>;
  outputs: Record<string, IConnection[]>;
  pos_x: number;
  pos_y: number;
}

// Define the specific Stage types extending the base Stage model
export interface Navigate extends Stage {
  endpoint: string;
}

export interface Wait extends Stage {
  waitType: WaitType;
  selector: ISelector;
  waitTime: number;
}

export interface Touch extends Stage {
  selector: ISelector;
  repeatOn: string;
  timeOnSeconds: number;
}

export interface SimpleRouter extends Stage {
  switchDefinitions: Record<string, string>;
}

export interface Enter extends Stage {
  selector: ISelector;
  text: string;
  speed: number;
}

export interface Command extends Stage {
  selector: ISelector;
  keys: CommandKey[];
  speed: number;
}

export interface Tab extends Stage {
  tabName: string;
}

export interface Scroll extends Stage {
  scrollType: ScrollType;
  scrollX: number;
  scrollY: number;
  selector: ISelector;
}

export interface Store extends Stage {
  storeType: StoreType;
  destination: string;
  sourceScript: string;
}

export interface Script extends Stage {
  javaScript: string;
}

export interface Broadcast extends Stage {
  broadcastType: BroadcastType;
  target: string;
  template: string;
  jobStorage: Record<string, string>;
}

// Define the Tour model with the stages
export interface IWorkflow extends IBaseEntity {
  name: string;
  startUrl: string;
  stages: Stage[]; // Array of stages, could be any of the Stage types
}

export interface IScheduler extends IBaseEntity {
  $type: string; // Type discriminator: "Daily", "Hourly", etc.
  name: string;
  isEnabled: boolean;
  lastRunTime?: string; // ISO date string
  nextRunTime?: string; // Calculated on backend
  clientId: string;
  deviceNameList: string[];
  workflowIdList: string[];
  timeOfDay: string; // e.g., "14:00"
  hours: number[]; // e.g., [0, 6, 12, 18]
  intervalInHours: number;
  startFrom: string; // ISO date string
  runTimes: string[]; // ISO date strings
}

// Define the Tour model with the stages
export interface TaskScheduler extends IBaseEntity {
  profileId: string;
  workflowIdList: string[];
  replay: boolean;
  activeCookies: boolean;
  isMobile: boolean;
  profileList: IProfile[];
  workflowList: IWorkflow[];
}

export interface IScheduledJob extends IBaseEntity {
  clientId: string;
  clientName: string;
  clientAddress: string;
  scheduleId: string;
  profileId: string;
  currentStageId: string;
  executedCount: number;
  state: JobState;
}