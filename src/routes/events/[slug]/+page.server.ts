import type { PageServerLoad } from './$types';
import { events_data } from '$lib/new_data';
import { error } from '@sveltejs/kit';

const categoryKeys: Record<string, 'T' | 'C' | 'I' | 'W'> = {
	technical: 'T',
	cultural: 'C',
	informals: 'I',
	workshops: 'W'
};

type CategoryEvent = {
	id: string;
	name: string;
	image: string;
	tags?: string[];
	[key: string]: unknown;
};
type CategoryData = { events: Record<string, CategoryEvent> };
const categoriesData = events_data as Record<'T' | 'C' | 'I' | 'W', CategoryData>;

export const load: PageServerLoad = ({ params, url }) => {
	const categorySlug = params.slug.toLowerCase();
	const categoryKey = categoryKeys[categorySlug];
	if (!categoryKey || !categoriesData[categoryKey]) throw error(404, 'Event category not found');

	const events = categoriesData[categoryKey].events;
	const eventIDs = Object.keys(events);
	const requestedID = url.searchParams.get('id');
	const eventID = requestedID && events[requestedID] ? requestedID : eventIDs[0] ?? null;
	const categoryName = {
		T: 'Technical',
		C: 'Cultural',
		I: 'Informal',
		W: 'Workshops'
	}[categoryKey];

	return { events, eventID, categoryKey, categorySlug, categoryName };
};
