<script lang="ts">
	import { enhance } from '$app/forms';
	import { wcaEvents } from '$lib/utils/config';
	import type { PageProps } from './$types';
	import { resolve } from '$app/paths';

	let { data, form }: PageProps = $props();

	let selectedEvent = $state(wcaEvents[0]);

	let availableRounds = $derived.by(() => {
		const eventGroups = data.groups.filter((g) => g.event === selectedEvent);
		const maxRound = eventGroups.reduce((max, g) => Math.max(max, g.round), 0);
		return Array.from({ length: maxRound + 1 }, (_, i) => i + 1);
	});
</script>

<div class="mx-auto max-w-5xl space-y-8 p-6">
	<div class="rounded-lg border-l-4 border-indigo-500 bg-white p-6 shadow">
		<h1 class="text-3xl font-extrabold text-gray-900">{data.competition.name}</h1>
		<div class="mt-2 flex gap-4 text-sm text-gray-600">
			<span>📅 {data.competition.date}</span>
			<span>🏫 {data.competition.university?.name ?? 'No University'}</span>
			<span class="rounded bg-indigo-100 px-2 py-0.5 text-indigo-700">
				{data.competition.session?.name}
			</span>
		</div>
	</div>

	<div class="grid grid-cols-1 gap-8 md:grid-cols-3">
		<div class="h-fit rounded-lg border border-gray-200 bg-white p-6 shadow">
			<h2 class="mb-4 text-lg font-bold">Add Competition Group</h2>

			<form method="POST" action="?/createGroup" use:enhance class="space-y-4">
				<div>
					<label for="event-select" class="block text-sm font-medium text-gray-700">Event</label>
					<select
						id="event-select"
						name="event"
						bind:value={selectedEvent}
						class="mt-1 block w-full rounded-md border p-2"
					>
						{#each wcaEvents as event (event)}
							<option value={event}>{event}</option>
						{/each}
					</select>
				</div>

				<div class="grid grid-cols-2 gap-2">
					<div>
						<label for="round-select" class="block text-sm font-medium text-gray-700">Round</label>
						<select id="round-select" name="round" class="mt-1 block w-full rounded-md border p-2">
							{#each availableRounds as r (r)}
								<option value={r}>{r}</option>
							{/each}
						</select>
					</div>
					<div>
						<label for="group-input" class="block text-sm font-medium text-gray-700">Group</label>
						<input
							id="group-input"
							type="number"
							name="group"
							min="1"
							value="1"
							class="mt-1 block w-full rounded-md border p-2"
						/>
					</div>
				</div>

				{#if form?.message}
					<p class="text-sm text-red-500">{form.message}</p>
				{/if}

				<button
					type="submit"
					class="w-full rounded-md bg-indigo-600 py-2 font-semibold text-white hover:bg-indigo-700"
				>
					Create Group
				</button>
			</form>
		</div>

		<div class="md:col-span-2">
			<h2 class="mb-4 text-xl font-bold">Existing Groups</h2>
			<div class="overflow-hidden rounded-lg border border-gray-200 bg-white shadow">
				<table class="min-w-full divide-y divide-gray-200">
					<thead class="bg-gray-50">
						<tr>
							<th
								scope="col"
								class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Event</th
							>
							<th
								scope="col"
								class="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase">Round</th
							>
							<th
								scope="col"
								class="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase">Group</th
							>
						</tr>
					</thead>
					<tbody class="divide-y divide-gray-200">
						{#each data.groups as g (g.id)}
							<tr class="group relative hover:bg-gray-50">
								<td class="px-4 py-3 text-sm font-medium text-gray-900">
									<a
										href={resolve('/admin/competitions/[compId]/[groupId]/results', {
											compId: data.competition.id.toString(),
											groupId: g.id.toString()
										})}
										class="after:absolute after:inset-0"
									>
										{g.event}
									</a>
								</td>
								<td class="px-4 py-3 text-center text-sm text-gray-500">{g.round}</td>
								<td class="px-4 py-3 text-center text-sm text-gray-500">{g.group}</td>
							</tr>
						{:else}
							<tr>
								<td colspan="3" class="px-4 py-8 text-center text-sm text-gray-400"
									>No groups created yet.</td
								>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
		</div>
	</div>
</div>
