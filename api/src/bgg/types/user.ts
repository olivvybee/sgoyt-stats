export interface BGGUser {
  id: number;
  name: string;
  firstname: string;
  lastname: string;
  avatarlink: string;
  yearregistered: number;
  lastlogin: string;
  stateorprovince: string;
  country: string;
  webaddress: string;
  xboxaccount: string;
  wiiaccount: string;
  psnaccount: string;
  battlenetaccount: string;
  steamaccount: string;
  traderating: number;
  marketrating: number;
}

export interface BGGUserApiResponse {
  user: BGGUser;
}
