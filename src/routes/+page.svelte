<script lang="ts">
    import StatCard from "$lib/components/StatCard.svelte";
    import IdeaCard from "$lib/components/IdeaCard.svelte";
    import { mockIdeas, getStats } from "$lib/data";
    import {
        Lightbulb,
        CheckCircle2,
        Clock,
        Archive,
        ArrowRight,
        TrendingUp,
    } from "lucide-svelte";

    const stats = getStats();
    const recentIdeas = mockIdeas.slice(0, 3);
    const topIdeas = [...mockIdeas]
        .sort((a, b) => b.votes - a.votes)
        .slice(0, 3);
</script>

<div class="dashboard-page py-12">
    <div class="container">
        <header class="flex justify-between items-end mb-10">
            <div>
                <h1 class="gradient-text">Welcome back, Innovator</h1>
                <p class="text-muted mt-2">
                    Here's what's happening on IdeaBoard today.
                </p>
            </div>
            <a href="/submit" class="btn btn-primary">
                <Lightbulb size={18} />
                Submit New Idea
            </a>
        </header>

        <!-- Stats Grid -->
        <div class="grid grid-cols-4 sm-grid-cols-2 xs-grid-cols-1 mb-12">
            <StatCard
                title="Total Ideas"
                value={stats.total}
                icon={Lightbulb}
                color="#6366f1"
                trend="+12%"
            />
            <StatCard
                title="Under Review"
                value={stats.underReview}
                icon={Clock}
                color="#f59e0b"
            />
            <StatCard
                title="Validated"
                value={stats.validated}
                icon={CheckCircle2}
                color="#10b981"
                trend="+5"
            />
            <StatCard
                title="Archived"
                value={stats.archived}
                icon={Archive}
                color="#94a3b8"
            />
        </div>

        <div class="dashboard-content grid grid-cols-3 gap-8">
            <!-- Left: Recent & Top Ideas -->
            <div class="col-span-2 flex flex-col gap-10">
                <section>
                    <div class="flex justify-between items-center mb-6">
                        <h2 class="section-title flex items-center gap-2">
                            <Clock size={24} class="text-primary" />
                            Recently Submitted
                        </h2>
                        <a
                            href="/browse"
                            class="text-sm font-semibold text-primary flex items-center gap-1 hover:underline"
                        >
                            View All <ArrowRight size={14} />
                        </a>
                    </div>
                    <div class="grid grid-cols-3 gap-6">
                        {#each recentIdeas as idea}
                            <IdeaCard {idea} />
                        {/each}
                    </div>
                </section>

                <section>
                    <div class="flex justify-between items-center mb-6">
                        <h2 class="section-title flex items-center gap-2">
                            <TrendingUp size={24} class="text-secondary" />
                            Trending Ideas
                        </h2>
                        <a
                            href="/browse?sort=popular"
                            class="text-sm font-semibold text-primary flex items-center gap-1 hover:underline"
                        >
                            Leaderboard <ArrowRight size={14} />
                        </a>
                    </div>
                    <div class="grid grid-cols-3 gap-6">
                        {#each topIdeas as idea}
                            <IdeaCard {idea} />
                        {/each}
                    </div>
                </section>
            </div>

            <!-- Right: Quick Insights -->
            <div class="col-span-1">
                <aside class="sticky-sidebar flex flex-col gap-6">
                    <div class="card glass-card">
                        <h3>Quick Insights</h3>
                        <div class="insight-list mt-4 flex flex-col gap-4">
                            <div class="insight-item flex gap-3">
                                <div class="dot green"></div>
                                <div>
                                    <p class="text-sm font-semibold">
                                        Tech leads innovation
                                    </p>
                                    <p class="text-xs text-muted">
                                        45% of ideas are in Tech category
                                    </p>
                                </div>
                            </div>
                            <div class="insight-item flex gap-3">
                                <div class="dot blue"></div>
                                <div>
                                    <p class="text-sm font-semibold">
                                        Strong Validation
                                    </p>
                                    <p class="text-xs text-muted">
                                        Averages 4.2 rating across board
                                    </p>
                                </div>
                            </div>
                        </div>
                        <button class="btn btn-outline w-full mt-6"
                            >View Full Analytics</button
                        >
                    </div>

                    <div class="card promo-card bg-primary text-white">
                        <h3>Need Help?</h3>
                        <p class="text-sm opacity-90 mt-2">
                            Check our guide on how to write effective problem
                            statements.
                        </p>
                        <button
                            class="btn bg-white text-primary font-bold mt-4 w-fit"
                            >Open Guide</button
                        >
                    </div>
                </aside>
            </div>
        </div>
    </div>
</div>

<style>
    .py-12 {
        padding-top: 3rem;
        padding-bottom: 3rem;
    }
    .mb-10 {
        margin-bottom: 2.5rem;
    }
    .mb-12 {
        margin-bottom: 3rem;
    }
    .mb-6 {
        margin-bottom: 1.5rem;
    }
    .mt-2 {
        margin-top: 0.5rem;
    }
    .mt-4 {
        margin-top: 1rem;
    }
    .mt-6 {
        margin-top: 1.5rem;
    }
    .w-full {
        width: 100%;
    }
    .w-fit {
        width: fit-content;
    }
    .grid-cols-4 {
        grid-template-columns: repeat(4, 1fr);
    }
    .grid-cols-3 {
        grid-template-columns: repeat(3, 1fr);
    }
    .col-span-2 {
        grid-column: span 2 / span 2;
    }
    .col-span-1 {
        grid-column: span 1 / span 1;
    }

    .section-title {
        font-size: 1.5rem;
        font-weight: 700;
    }

    .glass-card {
        background: var(--glass);
        backdrop-filter: blur(8px);
        border: 1px solid var(--border);
    }

    .dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        margin-top: 6px;
    }
    .dot.green {
        background: #10b981;
    }
    .dot.blue {
        background: #3b82f6;
    }

    .sticky-sidebar {
        position: sticky;
        top: 100px;
    }

    @media (max-width: 1024px) {
        .grid-cols-3 {
            grid-template-columns: 1fr;
        }
        .col-span-2,
        .col-span-1 {
            grid-column: span 1 / span 1;
        }
        .grid-cols-4 {
            grid-template-columns: repeat(2, 1fr);
        }
    }

    @media (max-width: 640px) {
        .grid-cols-4 {
            grid-template-columns: 1fr;
        }
        .flex.justify-between.items-end {
            flex-direction: column;
            align-items: flex-start;
            gap: 1.5rem;
        }
    }
</style>
