export interface IUser {
  id: number;
  name: string;
  username: string;
  password: string;
  email: string;
  createdAt: Date;
  LastModified: Date;
}

export enum UserSignalEvent {
  loadUsersEvent = 'LoadUsersEvent',
  loadedUsersEvent = 'LoadedUsersEvent',
  createUserEvent = 'CreateUserEvent',
  createdUserEvent = 'CreatedUserEvent'
};

export interface IUserLoadState {
  [UserSignalEvent.loadUsersEvent]?: boolean;
  [UserSignalEvent.createUserEvent]?: boolean;
}