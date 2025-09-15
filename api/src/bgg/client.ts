import { X2jOptions, XMLParser } from 'fast-xml-parser';
import { BGGThread, BGGThreadApiResponse } from './types/thread';
import { URLSearchParams } from 'url';
import { BGGGeeklist, BGGGeeklistApiResponse } from './types/geeklist';
import { BGGUser, BGGUserApiResponse } from './types/user';

export const BASE_URL = 'https://boardgamegeek.com';
export const MAX_RETRY_LIMIT = 6;

export class BGGClient {
  private apiKey: string;

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  private async makeRequest<TResponse>(path: string): Promise<string> {
    const url = buildUrl(BASE_URL, path);

    let retries = 0;
    while (retries <= MAX_RETRY_LIMIT) {
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${this.apiKey}`,
        },
      });

      if (response.status === 200) {
        return await response.text();
      }

      if (response.status >= 400) {
        throw new Error(response.statusText);
      }

      retries += 1;

      const delay = Math.pow(2, retries);
      console.log(
        `Received error code ${response.status}, trying again in ${delay} seconds`
      );

      await new Promise((resolve) => {
        setTimeout(resolve, 1000 * delay);
      });

      if (retries > MAX_RETRY_LIMIT) {
        throw new Error('Max retry limit reached');
      }
    }

    return '';
  }

  private async makeXmlV1Request<TResponse>(
    path: string,
    params?: URLSearchParams | undefined,
    parserOptions?: X2jOptions | undefined
  ): Promise<TResponse> {
    const fullPath = buildUrl('xmlapi', `${path}?${params?.toString()}`);
    const response = await this.makeRequest(fullPath);

    const parser = new XMLParser({
      ignoreAttributes: false,
      parseAttributeValue: true,
      attributeNamePrefix: '',
      ...parserOptions,
    });
    const parsedData = parser.parse(response);

    return parsedData;
  }

  private async makeXmlV2Request<TResponse>(
    path: string,
    params?: URLSearchParams | undefined,
    parserOptions?: X2jOptions | undefined
  ): Promise<TResponse> {
    const fullPath = buildUrl('xmlapi2', `${path}?${params?.toString()}`);
    const response = await this.makeRequest(fullPath);

    const parser = new XMLParser({
      ignoreAttributes: false,
      parseAttributeValue: true,
      attributeNamePrefix: '',
      ...parserOptions,
    });
    const parsedData = parser.parse(response);

    return parsedData;
  }

  async thread(
    id: number,
    { after }: { after?: number } = {}
  ): Promise<BGGThread> {
    const params = new URLSearchParams();

    params.append('id', id.toString());

    if (after) {
      params.append('minarticleid', after.toString());
    }

    const response: BGGThreadApiResponse = await this.makeXmlV2Request(
      'thread',
      params,
      {
        isArray: (tagName) => tagName === 'article',
      }
    );

    return response.thread;
  }

  async geeklist(id: number): Promise<BGGGeeklist> {
    const path = `/geeklist/${id}`;

    const response: BGGGeeklistApiResponse = await this.makeXmlV1Request(
      path,
      undefined,
      {}
    );

    return response.geeklist;
  }

  async user(username: string): Promise<BGGUser> {
    const params = new URLSearchParams();
    params.append('name', username);

    const response: BGGUserApiResponse = await this.makeXmlV2Request(
      'user',
      params
    );

    return response.user;
  }
}

const buildUrl = (start: string, end: string) => {
  const normalisedEnd = end.startsWith('/') ? end : `/${end}`;
  return `${start}${normalisedEnd}`;
};
