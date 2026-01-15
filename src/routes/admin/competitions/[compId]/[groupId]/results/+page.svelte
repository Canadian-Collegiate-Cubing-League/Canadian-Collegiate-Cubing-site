<script lang="ts">
	import { enhance } from '$app/forms';
	import { renderTime } from '$lib/utils/times';
	import type { PageProps } from './$types';
	import { resolve } from '$app/paths';

	let { data, form }: PageProps = $props();
</script>

<div class="mx-auto max-w-6xl space-y-8 p-6">
	<div class="flex items-center justify-between">
		<div>
			<a
				href={resolve('/admin/competitions/[compId]', { compId: data.competition.id.toString() })}
				class="text-sm text-indigo-600 hover:underline"
			>
				← Back to Groups
			</a>
			<h1 class="text-3xl font-extrabold text-gray-900">
				{data.group.event} - Round {data.group.round} (Group {data.group.group})
			</h1>
		</div>
	</div>

	<div class="grid grid-cols-1 gap-8 lg:grid-cols-4">
		<div class="h-fit rounded-lg border bg-white p-6 shadow-sm lg:col-span-1">
			<h2 class="mb-4 text-lg font-bold">Record Result</h2>
			<form method="POST" action="?/saveResult" use:enhance class="space-y-4">
				<div>
					<label for="competitor" class="block text-sm font-medium text-gray-700">Competitor</label>
					<select
						id="competitor"
						name="registrationId"
						class="mt-1 block w-full rounded-md border p-2"
						required
					>
						<option value="">Select Competitor...</option>
						{#each data.registrations as reg (reg.id)}
							<option value={reg.id}>{reg.competitorName}</option>
						{/each}
					</select>
				</div>

				<div class="space-y-2">
					<div class="block text-sm font-medium text-gray-700">Times</div>
					{#each [1, 2, 3, 4, 5] as i (i)}
						<div class="flex items-center gap-2">
							<span class="text-xs text-gray-400">#{i}</span>
							<input
								type="text"
								name="time{i}"
								placeholder="0.00"
								class="block w-full rounded-md border p-2 text-sm"
								required
							/>
						</div>
					{/each}
					<p class="text-[10px] text-gray-400 italic">Enter -1 for DNF, -2 for DNS</p>
				</div>

				{#if form?.message}
					<p class="text-sm {form.success ? 'text-green-600' : 'text-red-500'}">{form.message}</p>
				{/if}

				<button
					type="submit"
					class="w-full rounded-md bg-indigo-600 py-2 font-semibold text-white hover:bg-indigo-700"
				>
					Save Result
				</button>
			</form>
		</div>

		<div class="lg:col-span-3">
			<div class="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
				<table class="min-w-full divide-y divide-gray-200">
					<thead class="bg-gray-50">
						<tr>
							<th
								scope="col"
								class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase"
								>Competitor</th
							>
							{#each [1, 2, 3, 4, 5] as i (i)}
								<th
									scope="col"
									class="px-2 py-3 text-center text-xs font-medium text-gray-500 uppercase">T{i}</th
								>
							{/each}
							<th
								scope="col"
								class="px-4 py-3 text-center text-xs font-bold text-gray-900 uppercase">Average</th
							>
							<th
								scope="col"
								class="px-4 py-3 text-center text-xs font-bold text-gray-900 uppercase">Best</th
							>
						</tr>
					</thead>
					<tbody class="divide-y divide-gray-200">
						{#each data.results as res (res.id)}
							<tr class="hover:bg-gray-50">
								<td class="px-4 py-3 text-sm font-medium whitespace-nowrap text-gray-900">
									{res.competitorName}
								</td>
								<td class="px-2 py-3 text-center text-sm text-gray-500">{renderTime(res.time1)}</td>
								<td class="px-2 py-3 text-center text-sm text-gray-500">{renderTime(res.time2)}</td>
								<td class="px-2 py-3 text-center text-sm text-gray-500">{renderTime(res.time3)}</td>
								<td class="px-2 py-3 text-center text-sm text-gray-500">{renderTime(res.time4)}</td>
								<td class="px-2 py-3 text-center text-sm text-gray-500">{renderTime(res.time5)}</td>
								<td class="bg-indigo-50 px-4 py-3 text-center text-sm font-bold text-indigo-700">
									{renderTime(res.average)}
								</td>
								<td class="px-4 py-3 text-center text-sm font-bold text-gray-900">
									{renderTime(res.single)}
								</td>
							</tr>
						{:else}
							<tr>
								<td colspan="8" class="px-4 py-8 text-center text-sm text-gray-400"
									>No results recorded yet.</td
								>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
		</div>
	</div>
</div>
