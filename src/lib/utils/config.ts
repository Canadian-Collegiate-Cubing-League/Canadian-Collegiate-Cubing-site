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
export type wcaEvent = (typeof wcaEvents)[number];
