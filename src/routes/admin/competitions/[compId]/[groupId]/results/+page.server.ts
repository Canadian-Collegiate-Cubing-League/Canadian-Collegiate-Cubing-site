import { db } from '$lib/server/db';
import {
	Competition,
	CompetitionGroup,
	CompetitorRegistration,
	Competitor,
	Result
} from '$lib/server/db/schema';
import { calculateSingleAndAverage, resultCompareFn } from '$lib/utils/times.js';
import { error, fail, type Actions } from '@sveltejs/kit';
import { eq } from 'drizzle-orm';

export const load = async ({ params }) => {
	const groupId = parseInt(params.groupId);
	const compId = parseInt(params.compId);

	const [group] = await db.select().from(CompetitionGroup).where(eq(CompetitionGroup.id, groupId));
	const [competition] = await db.select().from(Competition).where(eq(Competition.id, compId));

	if (!group || !competition) throw error(404, 'Not found');

	const registrations = await db
		.select({
			id: CompetitorRegistration.id,
			competitorName: Competitor.name
		})
		.from(CompetitorRegistration)
		.innerJoin(Competitor, eq(CompetitorRegistration.competitor, Competitor.id))
		.where(eq(CompetitorRegistration.competition, compId));

	const results = await db
		.select({
			id: Result.id,
			competitorName: Competitor.name,
			time1: Result.time1,
			time2: Result.time2,
			time3: Result.time3,
			time4: Result.time4,
			time5: Result.time5,
			single: Result.single,
			average: Result.average
		})
		.from(Result)
		.innerJoin(CompetitorRegistration, eq(Result.competitorRegistration, CompetitorRegistration.id))
		.innerJoin(Competitor, eq(CompetitorRegistration.competitor, Competitor.id))
		.where(eq(Result.competitionGroup, groupId));

	results.sort(resultCompareFn);

	return { competition, group, registrations, results };
};

export const actions = {
	saveResult: async ({ request, params }) => {
		const groupId = parseInt(params.groupId ?? '');
		const data = await request.formData();

		const regId = parseInt(data.get('registrationId') as string);
		const times = [
			data.get('time1'),
			data.get('time2'),
			data.get('time3'),
			data.get('time4'),
			data.get('time5')
		].map((t) => parseInt(t as string));

		if (isNaN(groupId) || isNaN(regId) || times.some(isNaN)) {
			return fail(400, { message: 'All 5 times are required.' });
		}

		const [eventQuery] = await db
			.select({ event: CompetitionGroup.event })
			.from(CompetitionGroup)
			.where(eq(CompetitionGroup.id, groupId));

		if (!eventQuery) {
			return fail(400, { message: 'Invalid group id' });
		}

		const { single, average } = calculateSingleAndAverage(eventQuery.event, times);

		try {
			await db.insert(Result).values({
				competitionGroup: groupId,
				competitorRegistration: regId,
				time1: times[0],
				time2: times[1],
				time3: times[2],
				time4: times[3],
				time5: times[4],
				single,
				average
			});
			return { success: true, message: 'Result saved!' };
		} catch (e) {
			console.error(e);
			return fail(500, {
				message: 'Error saving result. Is there already a result for this competitor?'
			});
		}
	}
} satisfies Actions;
