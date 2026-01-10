import { permissionLevels, wcaEvents } from '../../utils/config'; // This must be a non-aliased URL as drizzle needs to run this before tsc transpiles it
import { sql } from 'drizzle-orm';
import {
	pgTable,
	text,
	timestamp,
	pgEnum,
	integer,
	serial,
	date,
	unique,
	check
} from 'drizzle-orm/pg-core';

export const permissionLevel = pgEnum('permission_level', permissionLevels);

export const Official = pgTable('user', {
	id: serial('id').primaryKey(),
	name: text('name').notNull(),
	email: text('email').notNull().unique(),
	passwordHash: text('password_hash').notNull(),
	permissionLevel: permissionLevel('permission_level')
});

export const AuthSession = pgTable('auth_session', {
	id: text('id').primaryKey(),
	userId: integer('user_id')
		.notNull()
		.references(() => Official.id, { onDelete: 'cascade' }),
	expiresAt: timestamp('expires_at', { withTimezone: true, mode: 'date' }).notNull()
});

export const University = pgTable('university', {
	id: serial('id').primaryKey(),
	name: text('name').notNull().unique()
});

export const Competitor = pgTable('competitor', {
	id: serial('id').primaryKey(),
	name: text('name').notNull(),
	university: integer('university_id').references(() => University.id)
});

export const AcademicSession = pgTable('academic_session', {
	id: serial('id').primaryKey(),
	name: text('name').notNull(),
	startDate: date('start_date').notNull()
});

export const Competition = pgTable('competition', {
	id: serial('id').primaryKey(),
	name: text('name').notNull(),
	date: date('date').notNull(),
	session: integer('session_id').references(() => AcademicSession.id, { onDelete: 'set null' }),
	university: integer('university_id').references(() => University.id, { onDelete: 'set null' })
});

// This tracks what university a competitor represented at a given competition (in order to correctly handle transfers)
// When someone competes, the university should be set to whatever the current university is on their profile.
export const CompetitorRegistration = pgTable(
	'competition_registration',
	{
		id: serial('id').primaryKey(),
		competitor: integer('competitor_id')
			.notNull()
			.references(() => Competitor.id, { onDelete: 'cascade' }),
		competition: integer('competition_id')
			.notNull()
			.references(() => Competition.id, { onDelete: 'cascade' }),
		university: integer('university_id').references(() => University.id, {
			onDelete: 'cascade'
		})
	},
	(t) => [unique('competitor_competition_unique').on(t.competitor, t.competition)]
);

export const WCAEvent = pgEnum('wca_event', wcaEvents);

export const CompetitionGroup = pgTable(
	'competition_group',
	{
		id: serial('id').primaryKey(),
		competition: integer('competition_id')
			.notNull()
			.references(() => Competition.id, { onDelete: 'cascade' }),
		event: WCAEvent('event').notNull(),
		round: integer('round').notNull(),
		group: integer('group').notNull()
	},
	(t) => [
		check('round_valid', sql`${t.round} > 0`),
		check('group_valid', sql`${t.group} > 0`),
		unique().on(t.competition, t.event, t.round, t.group)
	]
);

export const Result = pgTable(
	'result',
	{
		id: serial('id').primaryKey(),
		competitionGroup: integer('competition_group_id')
			.notNull()
			.references(() => CompetitionGroup.id, { onDelete: 'cascade' }),
		competitorRegistration: integer('competition_registration_id')
			.notNull()
			.references(() => CompetitorRegistration.id, { onDelete: 'cascade' }),
		time1: integer('time_1').notNull(),
		time2: integer('time_2').notNull(),
		time3: integer('time_3').notNull(),
		time4: integer('time_4').notNull(),
		time5: integer('time_5').notNull(),
		single: integer('single').notNull(),
		average: integer('average').notNull()
	},
	(t) => [
		check('time1_valid', sql`${t.time1} >= -2`),
		check('time2_valid', sql`${t.time2} >= -2`),
		check('time3_valid', sql`${t.time3} >= -2`),
		check('time4_valid', sql`${t.time4} >= -2`),
		check('time5_valid', sql`${t.time5} >= -2`),
		check('single_valid', sql`${t.single} >= -2`),
		check('average_valid', sql`${t.average} >= -2`)
	]
);

export const Ranking = pgTable(
	'ranking',
	{
		id: serial('id').primaryKey(),
		competitor: integer('competitor_id')
			.notNull()
			.references(() => Competitor.id, { onDelete: 'cascade' }),
		computedAfterCompetition: integer('computed_after_competition')
			.notNull()
			.references(() => Competition.id, { onDelete: 'set null' }),
		event: WCAEvent().notNull(),
		value: integer('value')
	},
	(t) => [
		check('ranking_valid', sql`${t.value} >= 0`),
		unique().on(t.competitor, t.computedAfterCompetition, t.event)
	]
);

export const Scramble = pgTable(
	'scramble',
	{
		id: serial('id').primaryKey(),
		competitionGroup: integer('competition_group_id')
			.notNull()
			.references(() => CompetitionGroup.id, { onDelete: 'cascade' }),
		scrambleNum: integer('scramble_num').notNull(),
		scramble: text('scramble').notNull()
	},
	(t) => [unique('unique_scramble_num_per_set').on(t.competitionGroup, t.scrambleNum)]
);

export type AuthSessionSchema = typeof AuthSession.$inferSelect;
export type OfficialSchema = typeof Official.$inferSelect;
