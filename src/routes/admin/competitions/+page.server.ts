import { db } from '$lib/server/db';
import { AcademicSession, Competition, University } from '$lib/server/db/schema';
import { fail, type Actions } from '@sveltejs/kit';
import { desc, eq } from 'drizzle-orm';

export const load = async () => {
	const competitions = await db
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
		.orderBy(desc(Competition.date));

	const universities = await db.select().from(University);
	const sessions = await db.select().from(AcademicSession);

	return { competitions, universities, sessions };
};

export const actions = {
	create: async ({ request }) => {
		const formData = await request.formData();
		const name = formData.get('name') as string;
		const date = formData.get('date') as string;
		const universityId = formData.get('universityId');
		const sessionId = formData.get('sessionId');

		if (!name || !date) {
			return fail(400, { message: 'Name and Date are required' });
		}

		try {
			await db.insert(Competition).values({
				name,
				date, // 'YYYY-MM-DD' string works with Drizzle date type
				university: universityId ? Number(universityId) : null,
				session: sessionId ? Number(sessionId) : null
			});
			return { success: true };
		} catch (error) {
			console.error(error);
			return fail(500, { message: 'Failed to create competition' });
		}
	}
} satisfies Actions;
