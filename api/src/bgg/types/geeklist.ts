export interface BGGGeeklistItem {
  id: number;
  objecttype: string;
  subtype: string;
  objectid: number;
  objectname: string;
  username: string;
  postdate: string;
  editdate: string;
  thumbs: number;
  imageid: number;
  body: string;
}

export interface BGGGeeklist {
  id: number;
  postdate: string;
  postdate_timestamp: number;
  editdate: string;
  editdate_timestamp: number;
  thumbs: number;
  numitems: number;
  username: string;
  title: string;
  description: string;
  item: BGGGeeklistItem[];
}

export interface BGGGeeklistApiResponse {
  geeklist: BGGGeeklist;
}
