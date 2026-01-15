<script lang="ts">
	import { enhance } from '$app/forms';
	import { resolve } from '$app/paths';
	import type { PageProps } from './$types';

	const { data }: PageProps = $props();
</script>

<div class="mx-auto max-w-6xl space-y-8 p-6">
	<header class="border-b pb-4">
		<h1 class="text-3xl font-bold text-gray-900">Competition Management</h1>
	</header>

	<div class="grid grid-cols-1 gap-8 lg:grid-cols-3">
		<section class="h-fit rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
			<h2 class="mb-4 text-xl font-semibold text-gray-800">Add New Competition</h2>
			<form method="POST" action="?/create" use:enhance class="space-y-4">
				<div>
					<label for="name" class="block text-sm font-medium text-gray-700">Competition Name</label>
					<input
						type="text"
						name="name"
						required
						class="mt-1 block w-full rounded-md border border-gray-300 p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
					/>
				</div>

				<div>
					<label for="date" class="block text-sm font-medium text-gray-700">Date</label>
					<input
						type="date"
						name="date"
						required
						class="mt-1 block w-full rounded-md border border-gray-300 p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
					/>
				</div>

				<div>
					<label for="universityId" class="block text-sm font-medium text-gray-700"
						>Host University</label
					>
					<select
						name="universityId"
						class="mt-1 block w-full rounded-md border border-gray-300 p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
					>
						<option value="">Select a University (Optional)</option>
						{#each data.universities as uni (uni.id)}
							<option value={uni.id}>{uni.name}</option>
						{/each}
					</select>
				</div>

				<div>
					<label for="sessionId" class="block text-sm font-medium text-gray-700"
						>Academic Session</label
					>
					<select
						name="sessionId"
						class="mt-1 block w-full rounded-md border border-gray-300 p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
					>
						<option value="">Select a Session (Optional)</option>
						{#each data.sessions as session (session.id)}
							<option value={session.id}>{session.name}</option>
						{/each}
					</select>
				</div>

				<button
					type="submit"
					class="w-full rounded-md bg-indigo-600 px-4 py-2 font-medium text-white transition-colors hover:bg-indigo-700"
				>
					Create Competition
				</button>
			</form>
		</section>

		<section class="lg:col-span-2">
			<div class="ring-opacity-5 overflow-hidden shadow ring-1 ring-black md:rounded-lg">
				<table class="min-w-full divide-y divide-gray-300 bg-white">
					<thead class="bg-gray-50">
						<tr>
							<th class="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Name</th>
							<th class="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Date</th>
							<th class="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">University</th>
							<th class="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Session</th>
						</tr>
					</thead>
					<tbody class="divide-y divide-gray-200">
						{#each data.competitions as comp (comp.id)}
							<tr class="transition-colors hover:bg-gray-50">
								<td class="px-3 py-4 text-sm font-medium whitespace-nowrap text-indigo-600">
									<a href={resolve('/admin/competitions/[compId]', { compId: comp.id.toString() })}>
										{comp.name}
									</a>
								</td>
								<td class="px-3 py-4 text-sm whitespace-nowrap text-gray-500">{comp.date}</td>
								<td class="px-3 py-4 text-sm whitespace-nowrap text-gray-500">
									{comp.university?.name ?? '—'}
								</td>
								<td class="px-3 py-4 text-sm whitespace-nowrap text-gray-500">
									<span
										class="inline-flex items-center rounded-full bg-blue-50 px-2 py-1 text-xs font-medium text-blue-700 ring-1 ring-blue-700/10 ring-inset"
									>
										{comp.session?.name ?? 'Unassigned'}
									</span>
								</td>
							</tr>
						{:else}
							<tr>
								<td colspan="4" class="px-3 py-10 text-center text-sm text-gray-500 italic">
									No competitions found. Add one to get started!
								</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
		</section>
	</div>
</div>
