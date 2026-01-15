import { DNF, eventSolves, NOT_ATTEMPTED, type WcaEvent } from './config';

export const renderTime = (time: number | null): string => {
	if (!time) {
		return '';
	}

	if (time == -2) {
		return 'DNS';
	}

	if (time == -1) {
		return 'DNF';
	}

	const seconds = time / 100;

	if (seconds >= 60) {
		const minutes = Math.floor(seconds / 60);
		const remainingSeconds = (seconds % 60).toFixed(2);
		// Pad seconds with leading zero if needed
		return `${minutes}:${remainingSeconds.padStart(5, '0')}`;
	}

	return seconds.toFixed(2);
};

const sortKey = (time: number): number => {
	return time < 0 ? Infinity : time;
};

export const calculateSingleAndAverage = (event: WcaEvent, times: number[]) => {
	const isMeanOfThree = eventSolves[event] == 3;

	const trimmedTimes = isMeanOfThree ? times.slice(0, 3) : times;

	const validTimes = trimmedTimes.filter((t) => t > 0);
	const dnfCount = trimmedTimes.filter((t) => t < 0).length;
	const hasUnattempted = trimmedTimes.some((t) => t === NOT_ATTEMPTED);

	let single = NOT_ATTEMPTED;
	let average = NOT_ATTEMPTED;

	if (validTimes.length > 0) {
		single = Math.min(...validTimes);
	} else if (dnfCount > 0) {
		single = DNF;
	} else {
		single = NOT_ATTEMPTED;
	}

	if (isMeanOfThree) {
		if (dnfCount > 0) {
			average = DNF;
		} else if (hasUnattempted) {
			average = NOT_ATTEMPTED;
		} else {
			const sum = trimmedTimes.reduce((a, b) => a + b, 0);
			average = Math.round(sum / 3);
		}
	} else {
		if (dnfCount >= 2) {
			average = DNF;
		} else if (hasUnattempted) {
			average = NOT_ATTEMPTED;
		} else {
			const sortedTimes = [...trimmedTimes].sort((a, b) => sortKey(a) - sortKey(b));

			const trimmedSum = sortedTimes[1] + sortedTimes[2] + sortedTimes[3];
			average = Math.round(trimmedSum / 3);
		}
	}

	return { single, average };
};

const compareTime = (time1: number, time2: number) => {
	if (time1 > 0 && time2 > 0) return time1 - time2;
	if (time1 < 0 && time2 > 0) return 1;
	if (time1 > 0 && time2 < 0) return -1;
	if (time1 == 0 && time2 != 0) return 1;
	if (time1 != 0 && time2 == 0) return -1;

	return 0;
};

interface ComparableResult {
	single: number;
	average: number;
}
export const resultCompareFn = (a: ComparableResult, b: ComparableResult) => {
	const averageComparison = compareTime(a.average, b.average);
	if (averageComparison != 0) return averageComparison;

	return compareTime(a.single, b.single);
};
