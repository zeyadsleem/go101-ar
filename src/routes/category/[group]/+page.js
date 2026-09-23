import { error } from '@sveltejs/kit';
import { getGroup, groups } from '$lib/content.js';

export const entries = () => groups.map((group) => ({ group: group.key }));

export async function load({ params }) {
  const group = getGroup(params.group);
  if (!group) {
    throw error(404, 'القسم غير موجود');
  }
  return { group };
}
