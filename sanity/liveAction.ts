'use server'

import {parseTags} from 'next-sanity/live'
import {updateTag} from 'next/cache'
import {draftMode} from 'next/headers'

/**
 * Content published in the Studio shows up on the live site within seconds. Since next-sanity 13,
 * <SanityLive>'s default action only marks the cache as stale, so visitors could keep seeing the
 * old text; expiring the tags keeps the behaviour the site has always had.
 */
export async function updateLiveContent(unsafeTags: unknown) {
  // Draft mode bypasses the cache, so there is nothing to expire.
  if ((await draftMode()).isEnabled) return 'refresh' as const

  const {tags} = parseTags(unsafeTags)
  for (const tag of tags) updateTag(tag)
}
