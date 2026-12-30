<script lang="ts">
	import CodeXml from '@lucide/svelte/icons/code-xml';

	interface Props {
		slug: string;
		size?: 'sm' | 'lg';
	}

	let { slug, size = 'sm' }: Props = $props();

	const boxClass = $derived(size === 'lg' ? 'size-14 rounded-xl' : 'size-10 rounded-lg');
	const iconClass = $derived(size === 'lg' ? 'size-6' : 'size-4');
</script>

{#if slug === 'billy'}
	<div class="{boxClass} border-hairline shrink-0 overflow-hidden border">
		<enhanced:img
			src="#lib/assets/images/projects/billy-icon.png?w=112;224"
			sizes={size === 'lg' ? '56px' : '40px'}
			alt="Billy app icon"
			class="block h-full w-full object-cover"
		/>
	</div>
{:else if slug === 'castle-stand'}
	<div class="{boxClass} border-hairline shrink-0 overflow-hidden border">
		<enhanced:img
			src="#lib/assets/images/projects/castle-stand-icon.png?w=112;224"
			sizes={size === 'lg' ? '56px' : '40px'}
			alt="Castle Stand game icon"
			class="block h-full w-full object-cover"
		/>
	</div>
{:else}
	<div
		aria-hidden="true"
		class="{boxClass} bg-surface border-hairline text-accent flex shrink-0 items-center justify-center border"
	>
		<CodeXml class={iconClass} />
	</div>
{/if}
