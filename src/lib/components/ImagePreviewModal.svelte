<script lang="ts">
	import Icon from '@iconify/svelte';
	import type { ProjectVisual } from '$lib/data/projects';
	import {
		MAX_ZOOM,
		MIN_ZOOM,
		clampPan,
		clampZoom,
		getNextIndex,
		getPrevIndex,
		stepZoom,
		type PanOffset
	} from '$lib/utils/imagePreview';

	let {
		images,
		currentIndex = 0,
		open = false,
		onClose,
		onSelect
	}: {
		images: ProjectVisual[];
		currentIndex?: number;
		open?: boolean;
		onClose: () => void;
		onSelect: (index: number) => void;
	} = $props();

	let zoom = $state(MIN_ZOOM);
	let pan = $state<PanOffset>({ x: 0, y: 0 });
	let isDragging = $state(false);
	let dragStart = { x: 0, y: 0 };
	let panStart: PanOffset = { x: 0, y: 0 };
	let imageEl = $state<HTMLImageElement | null>(null);
	let closeButtonEl = $state<HTMLButtonElement | null>(null);
	let dialogEl = $state<HTMLDivElement | null>(null);
	let lastFocusedEl: HTMLElement | null = null;

	const activeImage = $derived(images[currentIndex] ?? null);
	const hasMultiple = $derived(images.length > 1);
	const zoomPercent = $derived(`${Math.round(zoom * 100)}%`);
	const canPan = $derived(zoom > MIN_ZOOM);

	function resetTransform() {
		zoom = MIN_ZOOM;
		pan = { x: 0, y: 0 };
		isDragging = false;
	}

	function applyZoom(nextZoom: number) {
		const clamped = clampZoom(nextZoom);
		zoom = clamped;
		if (clamped <= MIN_ZOOM) {
			pan = { x: 0, y: 0 };
			return;
		}
		if (imageEl) {
			pan = clampPan(pan, clamped, imageEl.clientWidth, imageEl.clientHeight);
		}
	}

	function zoomIn() {
		applyZoom(stepZoom(zoom, 'in'));
	}

	function zoomOut() {
		applyZoom(stepZoom(zoom, 'out'));
	}

	function toggleDoubleClickZoom() {
		applyZoom(zoom > MIN_ZOOM ? MIN_ZOOM : 2);
	}

	function goPrev() {
		if (!hasMultiple) return;
		resetTransform();
		onSelect(getPrevIndex(currentIndex, images.length));
	}

	function goNext() {
		if (!hasMultiple) return;
		resetTransform();
		onSelect(getNextIndex(currentIndex, images.length));
	}

	function handleWheel(event: WheelEvent) {
		event.preventDefault();
		const direction = event.deltaY < 0 ? 'in' : 'out';
		applyZoom(stepZoom(zoom, direction));
	}

	function handlePointerDown(event: PointerEvent) {
		if (!canPan) return;
		event.preventDefault();
		isDragging = true;
		dragStart = { x: event.clientX, y: event.clientY };
		panStart = { ...pan };
		(event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
	}

	function handlePointerMove(event: PointerEvent) {
		if (!isDragging || !canPan) return;
		const dx = event.clientX - dragStart.x;
		const dy = event.clientY - dragStart.y;
		const nextOffset = { x: panStart.x + dx, y: panStart.y + dy };
		if (imageEl) {
			pan = clampPan(nextOffset, zoom, imageEl.clientWidth, imageEl.clientHeight);
		} else {
			pan = nextOffset;
		}
	}

	function handlePointerUp(event: PointerEvent) {
		if (!isDragging) return;
		isDragging = false;
		const target = event.currentTarget as HTMLElement;
		if (target.hasPointerCapture(event.pointerId)) {
			target.releasePointerCapture(event.pointerId);
		}
	}

	function getFocusableElements(): HTMLElement[] {
		if (!dialogEl) return [];
		const selector =
			'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
		return Array.from(dialogEl.querySelectorAll<HTMLElement>(selector));
	}

	function handleKeydown(event: KeyboardEvent) {
		if (!open) return;
		switch (event.key) {
			case 'Tab': {
				const focusable = getFocusableElements();
				if (focusable.length === 0) return;
				const first = focusable[0];
				const last = focusable[focusable.length - 1];
				if (event.shiftKey) {
					if (document.activeElement === first || !dialogEl?.contains(document.activeElement)) {
						event.preventDefault();
						last.focus();
					}
				} else if (document.activeElement === last || !dialogEl?.contains(document.activeElement)) {
					event.preventDefault();
					first.focus();
				}
				break;
			}
			case 'Escape':
				event.preventDefault();
				onClose();
				break;
			case 'ArrowLeft':
				if (hasMultiple) {
					event.preventDefault();
					goPrev();
				}
				break;
			case 'ArrowRight':
				if (hasMultiple) {
					event.preventDefault();
					goNext();
				}
				break;
			case '+':
			case '=':
				event.preventDefault();
				zoomIn();
				break;
			case '-':
			case '_':
				event.preventDefault();
				zoomOut();
				break;
			case '0':
				event.preventDefault();
				resetTransform();
				break;
		}
	}

	function handleBackdropClick(event: MouseEvent) {
		if (event.target === event.currentTarget) {
			onClose();
		}
	}

	// Reset zoom/pan when opening or switching images
	$effect(() => {
		if (open) {
			void currentIndex;
			resetTransform();
		}
	});

	// Lock body scroll, focus close button, and restore focus on close
	$effect(() => {
		if (!open) return;
		lastFocusedEl =
			document.activeElement instanceof HTMLElement ? document.activeElement : null;
		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = 'hidden';
		queueMicrotask(() => closeButtonEl?.focus());
		return () => {
			document.body.style.overflow = previousOverflow;
			lastFocusedEl?.focus();
			lastFocusedEl = null;
		};
	});
</script>

<svelte:window onkeydown={handleKeydown} />

{#if open && activeImage}
	<!-- svelte-ignore a11y_click_events_have_key_events -->
	<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
	<div
		bind:this={dialogEl}
		role="dialog"
		aria-modal="true"
		aria-label="Image preview"
		tabindex="-1"
		class="fixed inset-0 z-50 flex flex-col bg-[var(--color-scrim-dark)]/92 p-3 backdrop-blur-sm sm:p-6"
		onclick={handleBackdropClick}
	>
		<!-- Top toolbar -->
		<div class="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 pb-3">
			<div class="flex items-center gap-3 text-sm text-[var(--color-dark-muted)]">
				{#if hasMultiple}
					<span aria-live="polite" class="font-medium text-[var(--color-dark-ink)]">
						{currentIndex + 1} / {images.length}
					</span>
				{/if}
				<span class="hidden text-xs sm:inline">
					{canPan ? 'Drag to pan · Scroll to zoom' : 'Scroll or double-click to zoom'}
				</span>
			</div>

			<div class="flex items-center gap-1.5 sm:gap-2">
				<div
					class="flex items-center gap-1 rounded-full border border-[var(--color-hairline-dark)] bg-[var(--color-band-projects)] p-1 text-[var(--color-dark-ink)]"
				>
					<button
						type="button"
						onclick={zoomOut}
						disabled={zoom <= MIN_ZOOM}
						aria-label="Zoom out"
						class="inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-[var(--color-band-projects-card)] disabled:cursor-not-allowed disabled:opacity-40 sm:h-10 sm:w-10"
					>
						<Icon icon="lucide:zoom-out" width="16" aria-hidden="true" />
					</button>
					<span
						aria-live="polite"
						class="min-w-[3.25rem] text-center text-xs font-medium tabular-nums"
					>
						{zoomPercent}
					</span>
					<button
						type="button"
						onclick={zoomIn}
						disabled={zoom >= MAX_ZOOM}
						aria-label="Zoom in"
						class="inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-[var(--color-band-projects-card)] disabled:cursor-not-allowed disabled:opacity-40 sm:h-10 sm:w-10"
					>
						<Icon icon="lucide:zoom-in" width="16" aria-hidden="true" />
					</button>
					<button
						type="button"
						onclick={resetTransform}
						disabled={zoom === MIN_ZOOM && pan.x === 0 && pan.y === 0}
						aria-label="Reset zoom"
						class="inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-[var(--color-band-projects-card)] disabled:cursor-not-allowed disabled:opacity-40 sm:h-10 sm:w-10"
					>
						<Icon icon="lucide:rotate-ccw" width="15" aria-hidden="true" />
					</button>
				</div>

				<button
					bind:this={closeButtonEl}
					type="button"
					onclick={onClose}
					aria-label="Close preview"
					class="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-hairline-dark)] bg-[var(--color-band-projects)] text-[var(--color-dark-ink)] transition-colors hover:bg-[var(--color-band-projects-card)]"
				>
					<Icon icon="lucide:x" width="18" aria-hidden="true" />
				</button>
			</div>
		</div>

		<!-- Preview stage + caption container -->
		<div
			class="mx-auto flex min-h-0 w-full max-w-6xl flex-1 flex-col overflow-hidden rounded-2xl border border-[var(--color-hairline-dark)] bg-[var(--color-band-capabilities)] shadow-2xl"
		>
			<div class="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden">
				{#if hasMultiple}
					<button
						type="button"
						onclick={goPrev}
						aria-label="Previous image"
						class="absolute left-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-hairline-dark)] bg-[var(--color-band-projects)]/90 text-[var(--color-dark-ink)] shadow-lg backdrop-blur-sm transition-colors hover:bg-[var(--color-band-projects-card)] sm:left-4"
					>
						<Icon icon="lucide:chevron-left" width="20" aria-hidden="true" />
					</button>
				{/if}

				<!-- Interactive pan/zoom viewport -->
				<!-- svelte-ignore a11y_no_static_element_interactions -->
				<div
					class={`flex h-full w-full items-center justify-center overflow-hidden p-4 select-none sm:p-6 ${
						canPan ? (isDragging ? 'cursor-grabbing' : 'cursor-grab') : 'cursor-zoom-in'
					}`}
					style="touch-action: none;"
					onwheel={handleWheel}
					onpointerdown={handlePointerDown}
					onpointermove={handlePointerMove}
					onpointerup={handlePointerUp}
					onpointercancel={handlePointerUp}
					ondblclick={toggleDoubleClickZoom}
				>
					<img
						bind:this={imageEl}
						src={activeImage.src}
						alt={activeImage.alt}
						draggable="false"
						class={`max-h-full max-w-full rounded-lg object-contain shadow-md ${
							isDragging ? '' : 'transition-transform duration-150 ease-out'
						}`}
						style={`transform: translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom});`}
					/>
				</div>

				{#if hasMultiple}
					<button
						type="button"
						onclick={goNext}
						aria-label="Next image"
						class="absolute right-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-hairline-dark)] bg-[var(--color-band-projects)]/90 text-[var(--color-dark-ink)] shadow-lg backdrop-blur-sm transition-colors hover:bg-[var(--color-band-projects-card)] sm:right-4"
					>
						<Icon icon="lucide:chevron-right" width="20" aria-hidden="true" />
					</button>
				{/if}
			</div>

			<!-- Caption / description below the image -->
			<div
				class="border-t border-[var(--color-hairline-dark)] bg-[var(--color-band-projects)] px-5 py-3.5 text-sm leading-relaxed text-[var(--color-dark-muted)] sm:px-6 sm:py-4"
			>
				<p class="mx-auto max-w-[75ch] text-center">{activeImage.caption}</p>
			</div>
		</div>
	</div>
{/if}
