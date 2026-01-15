import { db } from '$lib/server/db';
import { Competition, CompetitionGroup, University, AcademicSession } from '$lib/server/db/schema';
import { wcaEvents, type WcaEvent } from '$lib/utils/config.js';
import { error, fail, redirect, type Actions } from '@sveltejs/kit';
import { eq, asc, and, max } from 'drizzle-orm';

export const load = async ({ params }) => {
	const compId = parseInt(params.compId);

	if (Number.isNaN(compId)) {
		return redirect(307, '/admin/competitions');
	}

	const competitionResult = await db
		.select({
			id: Competition.id,
			name: Competition.name,
			date: Competition.date,
			university: University,
			session: AcademicSession
		})
		.from(Competition)
		.leftJoin(University, eq(Competition.university, University.id))
		.leftJoin(AcademicSession, eq(Competition.session, AcademicSession.id))
		.where(eq(Competition.id, compId));

	const competition = competitionResult[0];
	if (!competition) throw error(404, 'Competition not found');

	const groups = await db
		.select()
		.from(CompetitionGroup)
		.where(eq(CompetitionGroup.competition, compId))
		.orderBy(asc(CompetitionGroup.event), asc(CompetitionGroup.round), asc(CompetitionGroup.group));

	return { competition, groups };
};

export const actions = {
	createGroup: async ({ request, params }) => {
		const compId = parseInt(params.compId ?? '');
		const data = await request.formData();

		const eventParam = data.get('event') as string;
		const round = parseInt(data.get('round') as string);

		if (!eventParam || isNaN(round)) {
			return fail(400, { message: 'Invalid input data' });
		}

		if (!wcaEvents.includes(eventParam as WcaEvent)) {
			return fail(400, { message: 'Invalid event' });
		}

		const event = eventParam as WcaEvent;

		await db.transaction(async (tx) => {
			if (round > 1) {
				const check = await tx
					.select()
					.from(CompetitionGroup)
					.where(
						and(
							eq(CompetitionGroup.competition, compId),
							eq(CompetitionGroup.event, event),
							eq(CompetitionGroup.round, round - 1)
						)
					);

				if (!check.length) {
					return fail(400, {
						message: `Round ${round - 1} must be created before Round ${round}.`
					});
				}
			}

			try {
				const [maxResult] = await tx
					.select({ currentMax: max(CompetitionGroup.group) })
					.from(CompetitionGroup)
					.where(
						and(
							eq(CompetitionGroup.competition, compId),
							eq(CompetitionGroup.event, event),
							eq(CompetitionGroup.round, round)
						)
					);

				const nextGroupNumber = (maxResult?.currentMax ?? 0) + 1;

				await tx.insert(CompetitionGroup).values({
					competition: compId,
					event: event,
					round,
					group: nextGroupNumber
				});
				return { success: true };
			} catch (e) {
				console.error(e);
				return fail(500, { message: 'Failed to create group. It might already exist.' });
			}
		});
	}
} satisfies Actions;
