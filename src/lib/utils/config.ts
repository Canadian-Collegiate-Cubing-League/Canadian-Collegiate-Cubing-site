export const NOT_ATTEMPTED = 0;
export const DNF = -1;
export const DNS = -2;

export const permissionLevels = [
	'trainee',
	'local',
	'senior',
	'vp',
	'president',
	'site_admin'
] as const;
export type PermissionLevel = (typeof permissionLevels)[number];

export const wcaEvents = [
	'333',
	'222',
	'444',
	'555',
	'666',
	'777',
	'333bf',
	'333fm',
	'333oh',
	'clock',
	'minx',
	'pyram',
	'skewb',
	'sq1',
	'444bf',
	'555bf',
	'333mbf'
] as const;
export type WcaEvent = (typeof wcaEvents)[number];

export const eventNames: Record<WcaEvent, string> = {
	'333': '3x3x3 Cube',
	'222': '2x2x2 Cube',
	'444': '4x4x4 Cube',
	'555': '5x5x5 Cube',
	'666': '6x6x6 Cube',
	'777': '7x7x7 Cube',
	'333bf': '3x3x3 Blindfolded',
	'333fm': '3x3x3 Fewest Moves',
	'333oh': '3x3x3 One-Handed',
	minx: 'Megaminx',
	pyram: 'Pyraminx',
	clock: 'Clock',
	skewb: 'Skewb',
	sq1: 'Square-1',
	'444bf': '4x4x4 Blindfolded',
	'555bf': '5x5x5 Blindfolded',
	'333mbf': '3x3x3 Multi-Blind'
} as const;

export const eventSolves: Record<WcaEvent, number> = {
	'333': 5,
	'222': 5,
	'444': 5,
	'555': 5,
	'666': 3,
	'777': 3,
	'333bf': 3,
	'333fm': 3,
	'333oh': 5,
	minx: 5,
	pyram: 5,
	clock: 5,
	skewb: 5,
	sq1: 5,
	'444bf': 3,
	'555bf': 3,
	'333mbf': 3
} as const;

export const eventListIdx: Record<WcaEvent, number> = {
	'333': 0,
	'222': 1,
	'444': 2,
	'555': 3,
	'666': 4,
	'777': 5,
	'333bf': 6,
	'333fm': 7,
	'333oh': 8,
	clock: 9,
	minx: 10,
	pyram: 11,
	skewb: 12,
	sq1: 13,
	'444bf': 14,
	'555bf': 15,
	'333mbf': 16
} as const;
