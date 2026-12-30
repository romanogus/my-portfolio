<script lang="ts">
	import X from '@lucide/svelte/icons/x';
	import { tick } from 'svelte';
	import {
		applyConsentChoice,
		readConsentChoice,
		registerCookiePreferencesHandler
	} from '#lib/analytics.ts';

	let visible = $state(false);
	let customizing = $state(false);
	let analyticsEnabled = $state(false);
	let statusMessage = $state('');
	let opener = $state<HTMLElement | null>(null);

	let bannerEl = $state<HTMLElement | null>(null);
	let analyticsCheckbox = $state<HTMLInputElement | null>(null);

	async function openBanner(reopenedBy: HTMLElement | null) {
		const choice = readConsentChoice();
		analyticsEnabled = choice?.analytics ?? false;
		opener = reopenedBy;
		customizing = Boolean(reopenedBy);
		statusMessage = '';
		visible = true;

		if (reopenedBy) {
			await tick();
			analyticsCheckbox?.focus();
		}
	}

	function closeBanner() {
		const hadFocus = Boolean(
			bannerEl && document.activeElement && bannerEl.contains(document.activeElement)
		);
		const returnTarget = opener;
		visible = false;
		opener = null;

		if (!hadFocus) return;
		if (returnTarget?.isConnected) {
			returnTarget.focus();
		} else {
			const main = document.getElementById('main-content');
			main?.focus({ preventScroll: true });
		}
	}

	function saveChoice(analytics: boolean) {
		applyConsentChoice({ analytics });
		statusMessage = analytics
			? 'Analytics cookie preferences saved: enabled.'
			: 'Analytics cookie preferences saved: declined.';
		closeBanner();
	}

	async function toggleCustomize() {
		customizing = !customizing;
		if (customizing) {
			await tick();
			analyticsCheckbox?.focus();
		}
	}

	$effect(() => {
		registerCookiePreferencesHandler((trigger) => {
			void openBanner(trigger);
		});

		if (!readConsentChoice()) {
			void openBanner(null);
		}

		const handleKeydown = (event: KeyboardEvent) => {
			if (event.key === 'Escape' && visible && opener) {
				closeBanner();
			}
		};

		document.addEventListener('keydown', handleKeydown);

		return () => {
			registerCookiePreferencesHandler(null);
			document.removeEventListener('keydown', handleKeydown);
		};
	});
</script>

{#if visible}
	<section
		bind:this={bannerEl}
		id="cookie-consent"
		aria-labelledby="cookie-consent-title"
		class="fixed inset-x-0 bottom-0 z-50 md:inset-x-auto md:right-6 md:bottom-6 md:w-[26rem]"
	>
		<div
			class="bg-surface border-hairline relative max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain rounded-t-xl border-t px-4 pt-5 pb-[max(1rem,env(safe-area-inset-bottom))] text-sm leading-6 md:rounded-xl md:border md:p-6"
		>
			<div class="bg-accent absolute inset-x-0 top-0 h-0.5 rounded-t-xl" aria-hidden="true"></div>

			{#if opener}
				<button
					type="button"
					onclick={closeBanner}
					aria-label="Close without changing preferences"
					class="text-ink-muted hover:text-ink hover:bg-canvas/60 absolute top-2 right-2 inline-flex size-11 cursor-pointer items-center justify-center rounded-lg transition-colors"
				>
					<X class="size-4" aria-hidden="true" />
				</button>
			{/if}

			<h2
				id="cookie-consent-title"
				class="text-ink mb-2 text-base font-semibold tracking-tight {opener ? 'pr-10' : ''}"
			>
				Privacy &amp; Analytics
			</h2>

			<p class="text-ink-body text-sm leading-6">
				This portfolio uses optional Google Analytics 4 cookies to measure visits and link clicks.
				No advertising trackers are used.
				<button
					type="button"
					aria-controls="cookie-consent-options"
					aria-expanded={customizing}
					onclick={toggleCustomize}
					class="text-accent hover:text-accent-soft ml-1 cursor-pointer font-medium underline underline-offset-4 transition-colors"
				>
					Customize
				</button>
			</p>

			{#if customizing}
				<fieldset id="cookie-consent-options" class="border-hairline mt-4 space-y-2 border-t pt-3">
					<legend class="sr-only">Choose which cookies to allow</legend>

					<label class="text-ink-muted flex items-start gap-3 py-1 text-xs leading-5">
						<input type="checkbox" checked disabled class="accent-accent mt-0.5 size-4 shrink-0" />
						<span>
							<span class="text-ink font-medium">Essential</span> — remembers your cookie choice in local
							storage. Always active.
						</span>
					</label>

					<label class="text-ink-body flex cursor-pointer items-start gap-3 py-1 text-xs leading-5">
						<input
							bind:this={analyticsCheckbox}
							bind:checked={analyticsEnabled}
							type="checkbox"
							name="analytics"
							class="accent-accent mt-0.5 size-4 shrink-0 cursor-pointer"
						/>
						<span>
							<span class="text-ink font-medium">Analytics</span> — Google Analytics 4 via Google Tag
							Manager to understand visits, project views, and link clicks.
						</span>
					</label>
				</fieldset>
			{/if}

			<div class="mt-4 grid grid-cols-2 gap-3">
				<button
					type="button"
					onclick={() => saveChoice(false)}
					class="bg-canvas text-ink border-hairline min-h-11 cursor-pointer rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors hover:border-slate-600"
				>
					Decline
				</button>

				{#if customizing}
					<button
						type="button"
						onclick={() => saveChoice(analyticsEnabled)}
						class="bg-accent text-canvas hover:bg-accent-soft min-h-11 cursor-pointer rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors"
					>
						Save preferences
					</button>
				{:else}
					<button
						type="button"
						onclick={() => saveChoice(true)}
						class="bg-accent text-canvas hover:bg-accent-soft min-h-11 cursor-pointer rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors"
					>
						Accept
					</button>
				{/if}
			</div>
		</div>
	</section>
{/if}

<p id="cookie-consent-status" class="sr-only" role="status" aria-live="polite">
	{statusMessage}
</p>
