/**
 * Find new SGOYT lists and add them to the database.
 */

import { config as loadEnv } from 'dotenv';

import { BGGClient } from '@/bgg';
import { getLatestList, createList } from '@/db/lists';
import { BGGThreadEntry } from '@/bgg/types/thread';
import { List } from '@/__generated__/prisma/client';
import { getUserByUsername } from '@/db/users/getUserByUsername';
import { getListById } from '@/db/lists/getListById';

const MAY_2013_LIST_ID = 156765;

const GEEKLIST_URL_REGEX = new RegExp(/\/geeklist\/(\d+)/g);

const getListIdFromPost = (post: BGGThreadEntry) => {
  // Find all the matches and only return the latest one referenced,
  // to account for posts that quote older posts
  let latestId = 0;

  let match;
  while ((match = GEEKLIST_URL_REGEX.exec(post.body)) !== null) {
    const id = parseInt(match[1]);
    if (id > latestId) {
      latestId = id;
    }
  }

  if (latestId === 0) {
    return undefined;
  }

  return {
    id: latestId,
    announcementPostId: post.id,
  };
};

const runScript = async () => {
  const subscriptionThreadId = parseInt(
    process.env.SUBSCRIPTION_THREAD_ID || ''
  );
  if (isNaN(subscriptionThreadId)) {
    throw new Error('SUBSCRIPTION_THREAD_ID env var is not set');
  }

  const latestList = await getLatestList();
  const latestEntryId = latestList?.announcementPostId;

  if (latestList) {
    console.log(`Newest list is ${latestList.id} (${latestList.name})`);
  }

  const bgg = new BGGClient(process.env.BGG_API_KEY || '');
  const thread = await bgg.thread(subscriptionThreadId, {
    after: latestEntryId,
  });

  const newLists = thread.articles.article
    .filter((entry) => entry.id !== latestEntryId)
    .map(getListIdFromPost)
    .filter((list) => list !== undefined);

  const lists: List[] = [];

  for (const list of newLists) {
    const existingList = await getListById(list.id);
    if (existingList) {
      continue;
    }

    console.log(`Fetching list ${list.id}...`);

    const listDetails = await bgg.geeklist(list.id);

    let user = await getUserByUsername(listDetails.username);
    if (!user) {
      const userData = await bgg.user(listDetails.username);
      user = {
        id: userData.id,
        username: userData.name,
      };
    }

    const yearMatch =
      list.id === MAY_2013_LIST_ID
        ? ['2013']
        : listDetails.title.match(/20\d\d/);
    if (!yearMatch) {
      throw new Error(
        `Couldn't parse year from list name "${listDetails.title}"`
      );
    }
    const year = parseInt(yearMatch[0]);

    const month = [
      'n/a',
      'jan',
      'feb',
      'mar',
      'apr',
      'may',
      'jun',
      'jul',
      'aug',
      'sep',
      'oct',
      'nov',
      'dec',
    ].findIndex((monthName) =>
      listDetails.title.toLowerCase().includes(monthName)
    );
    if (month === -1) {
      throw new Error(
        `Couldn't parse month from list name "${listDetails.title}"`
      );
    }

    const dbList = await createList({
      id: list.id,
      announcementPostId: list.announcementPostId,
      name: listDetails.title,
      year,
      month,
      host: {
        id: user?.id,
        username: user?.username,
      },
    });

    lists.push(dbList);
    console.log(`Created list "${listDetails.title}"`);
  }

  console.log(`Created ${lists.length} new lists!`);
};

loadEnv();
runScript();
