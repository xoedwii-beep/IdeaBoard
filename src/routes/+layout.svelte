<script lang="ts">
	import "../app.css";
	import { theme } from "$lib/theme";
	import {
		Sun,
		Moon,
		Lightbulb,
		LayoutDashboard,
		Search,
		PlusCircle,
	} from "lucide-svelte";
	import { page } from "$app/stores";

	let { children } = $props();

	function toggleTheme() {
		theme.update((t) => (t === "light" ? "dark" : "light"));
	}

	const navItems = [
		{ name: "Dashboard", icon: LayoutDashboard, path: "/" },
		{ name: "Browse Ideas", icon: Search, path: "/browse" },
		{ name: "Analytics", icon: Search, path: "/analytics" },
		{ name: "Submit Idea", icon: PlusCircle, path: "/submit" },
	];
</script>

<div class="app-shell">
	<nav class="navbar">
		<div class="container flex justify-between items-center h-full">
			<a href="/" class="logo flex items-center gap-2">
				<div class="logo-icon">
					<Lightbulb size={24} class="text-primary" />
				</div>
				<span class="logo-text"
					>Idea<span class="text-primary">Board</span></span
				>
			</a>

			<div class="nav-links flex items-center gap-8">
				{#each navItems as item}
					<a
						href={item.path}
						class="nav-item flex items-center gap-2 {$page.url
							.pathname === item.path
							? 'active'
							: ''}"
					>
						<item.icon size={18} />
						<span>{item.name}</span>
					</a>
				{/each}
			</div>

			<div class="nav-actions flex items-center gap-4">
				<button
					onclick={toggleTheme}
					class="theme-toggle btn-icon"
					aria-label="Toggle theme"
				>
					{#if $theme === "light"}
						<Moon size={20} />
					{:else}
						<Sun size={20} />
					{/if}
				</button>
				<button class="btn btn-primary">Sign In</button>
			</div>
		</div>
	</nav>

	<main>
		{@render children()}
	</main>

	<footer class="footer">
		<div class="container">
			<div class="footer-content flex justify-between items-center">
				<p class="text-muted text-sm">
					&copy; 2026 IdeaBoard. All rights reserved.
				</p>
				<div class="footer-links flex gap-4 text-sm text-muted">
					<a href="/privacy">Privacy</a>
					<a href="/terms">Terms</a>
					<a href="/contact">Contact</a>
				</div>
			</div>
		</div>
	</footer>
</div>

<style>
	.app-shell {
		display: flex;
		flex-direction: column;
		min-height: 100vh;
	}

	.navbar {
		height: 70px;
		background: var(--glass);
		backdrop-filter: blur(12px);
		border-bottom: 1px solid var(--border);
		position: sticky;
		top: 0;
		z-index: 100;
	}

	.logo-text {
		font-size: 1.5rem;
		font-weight: 800;
		letter-spacing: -0.02em;
	}

	.nav-item {
		font-weight: 500;
		color: var(--text-muted);
		transition: var(--transition);
		padding: 0.5rem 0;
		border-bottom: 2px solid transparent;
	}

	.nav-item:hover,
	.nav-item.active {
		color: var(--primary);
	}

	.nav-item.active {
		border-bottom-color: var(--primary);
	}

	.btn-icon {
		background: var(--bg-card);
		border: 1px solid var(--border);
		color: var(--text-main);
		width: 40px;
		height: 40px;
		border-radius: var(--radius);
		display: flex;
		align-items: center;
		justify-content: center;
		transition: var(--transition);
	}

	.btn-icon:hover {
		background: var(--border);
	}

	main {
		flex: 1;
	}

	.footer {
		padding: 2rem 0;
		border-top: 1px solid var(--border);
		background: var(--bg-card);
	}

	@media (max-width: 768px) {
		.nav-links {
			display: none;
		}
	}
</style>
