<script lang="ts">
    import { onMount } from "svelte";
    import { Chart, registerables } from "chart.js";
    import {
        TrendingUp,
        BarChart3,
        PieChart,
        Info,
        Download,
    } from "lucide-svelte";
    import { mockIdeas } from "$lib/data";

    Chart.register(...registerables);

    let categoryCanvas: HTMLCanvasElement;
    let trendCanvas: HTMLCanvasElement;

    onMount(() => {
        // Category Distribution Chart
        const categories = ["Tech", "Business", "Social", "Product", "Health"];
        const categoryData = categories.map((cat) => ({
            label: cat,
            count: mockIdeas.filter((i) => i.category === cat).length,
        }));

        new Chart(categoryCanvas, {
            type: "doughnut",
            data: {
                labels: categoryData.map((d) => d.label),
                datasets: [
                    {
                        data: categoryData.map((d) => d.count),
                        backgroundColor: [
                            "#6366f1",
                            "#10b981",
                            "#f59e0b",
                            "#ef4444",
                            "#8b5cf6",
                        ],
                        borderWidth: 0,
                        hoverOffset: 10,
                    },
                ],
            },
            options: {
                responsive: true,
                plugins: {
                    legend: { position: "bottom" },
                },
                cutout: "70%",
            },
        });

        // Interest Trends (Mock)
        new Chart(trendCanvas, {
            type: "line",
            data: {
                labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
                datasets: [
                    {
                        label: "Total Submissions",
                        data: [12, 19, 11, 25, 22, 30],
                        borderColor: "#6366f1",
                        backgroundColor: "rgba(99, 102, 241, 0.1)",
                        fill: true,
                        tension: 0.4,
                    },
                    {
                        label: "Validated Ideas",
                        data: [5, 8, 4, 12, 11, 15],
                        borderColor: "#10b981",
                        backgroundColor: "rgba(16, 185, 129, 0.1)",
                        fill: true,
                        tension: 0.4,
                    },
                ],
            },
            options: {
                responsive: true,
                plugins: {
                    legend: { position: "bottom" },
                },
                scales: {
                    y: { beginAtZero: true },
                },
            },
        });
    });
</script>

<div class="analytics-page py-12">
    <div class="container">
        <header class="flex justify-between items-center mb-10">
            <div>
                <h1 class="">Performance Analytics</h1>
                <p class="text-muted mt-1">
                    Deep dive into idea maturity and community interest trends.
                </p>
            </div>
            <button
                class="btn btn-outline"
                onclick={() => alert("Exporting data...")}
            >
                <Download size={18} />
                Export Report
            </button>
        </header>

        <div class="analytics-grid grid grid-cols-3 gap-8">
            <!-- Summary Stats -->
            <div class="col-span-3 grid grid-cols-4 gap-6">
                <div class="card glass-card">
                    <p class="text-sm text-muted font-medium">
                        Avg. Validation Score
                    </p>
                    <div class="flex items-center gap-2 mt-1">
                        <h2 class="text-2xl">4.2/5.0</h2>
                        <span class="text-xs text-secondary font-bold"
                            >+0.3</span
                        >
                    </div>
                </div>
                <div class="card glass-card">
                    <p class="text-sm text-muted font-medium">Monthly Growth</p>
                    <div class="flex items-center gap-2 mt-1">
                        <h2 class="text-2xl">24%</h2>
                        <TrendingUp size={20} class="text-secondary" />
                    </div>
                </div>
                <div class="card glass-card">
                    <p class="text-sm text-muted font-medium">
                        Top Contributor
                    </p>
                    <div class="flex items-center gap-2 mt-1">
                        <h2 class="text-2xl">Sarah Chen</h2>
                    </div>
                </div>
                <div class="card glass-card">
                    <p class="text-sm text-muted font-medium">
                        Engagement Rate
                    </p>
                    <div class="flex items-center gap-2 mt-1">
                        <h2 class="text-2xl">68%</h2>
                        <span class="text-xs text-secondary font-bold"
                            >Stable</span
                        >
                    </div>
                </div>
            </div>

            <!-- Charts Section -->
            <div class="col-span-2 card">
                <div
                    class="chart-header flex justify-between items-center mb-6"
                >
                    <h3 class="flex items-center gap-2">
                        <TrendingUp size={20} class="text-primary" />
                        Submission & Validation Trends
                    </h3>
                    <div class="flex gap-2">
                        <button class="btn-xs active">6M</button>
                        <button class="btn-xs">1Y</button>
                    </div>
                </div>
                <div class="chart-container">
                    <canvas bind:this={trendCanvas}></canvas>
                </div>
            </div>

            <div class="col-span-1 card">
                <h3 class="flex items-center gap-2 mb-6">
                    <PieChart size={20} class="text-secondary" />
                    Category Distribution
                </h3>
                <div class="chart-container-donut">
                    <canvas bind:this={categoryCanvas}></canvas>
                </div>
                <div class="chart-legend mt-6 pt-6 border-t">
                    <div class="flex items-center gap-2 mb-2">
                        <Info size={14} class="text-muted" />
                        <span class="text-xs text-muted"
                            >Tech remains the most active sector.</span
                        >
                    </div>
                </div>
            </div>

            <!-- Top Ideas Leaderboard -->
            <div class="col-span-3 card">
                <h3 class="mb-6 flex items-center gap-2">
                    <BarChart3 size={20} class="text-accent" />
                    Top Validated Ideas
                </h3>
                <div class="leaderboard-table overflow-x-auto">
                    <table class="w-full">
                        <thead>
                            <tr class="text-left text-sm text-muted border-b">
                                <th class="py-3 font-medium">Idea ID</th>
                                <th class="py-3 font-medium">Title</th>
                                <th class="py-3 font-medium">Category</th>
                                <th class="py-3 font-medium">Status</th>
                                <th class="py-3 font-medium">Interest Score</th>
                                <th class="py-3 font-medium">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {#each mockIdeas.slice(0, 5) as idea}
                                <tr
                                    class="border-b hover:bg-card-hover transition-colors"
                                >
                                    <td class="py-4 text-sm">{idea.id}</td>
                                    <td class="py-4 font-semibold"
                                        >{idea.title}</td
                                    >
                                    <td class="py-4 text-sm">{idea.category}</td
                                    >
                                    <td class="py-4">
                                        <span
                                            class="badge"
                                            style="background: rgba(16, 185, 129, 0.1); color: #10b981"
                                            >{idea.status}</span
                                        >
                                    </td>
                                    <td class="py-4">
                                        <div class="flex items-center gap-2">
                                            <div class="mini-progress-bar">
                                                <div
                                                    class="fill"
                                                    style="width: {Math.random() *
                                                        40 +
                                                        60}%"
                                                ></div>
                                            </div>
                                            <span class="text-xs font-bold"
                                                >{Math.floor(
                                                    Math.random() * 20 + 75,
                                                )}%</span
                                            >
                                        </div>
                                    </td>
                                    <td class="py-4">
                                        <a
                                            href="/ideas/{idea.id}"
                                            class="text-primary text-xs font-bold hover:underline"
                                            >Full Report</a
                                        >
                                    </td>
                                </tr>
                            {/each}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    </div>
</div>

<style>
    .col-span-3 {
        grid-column: span 3 / span 3;
    }
    .col-span-2 {
        grid-column: span 2 / span 2;
    }
    .col-span-1 {
        grid-column: span 1 / span 1;
    }
    .w-full {
        width: 100%;
    }
    .overflow-x-auto {
        overflow-x: auto;
    }
    .mt-1 {
        margin-top: 0.25rem;
    }
    .mt-6 {
        margin-top: 1.5rem;
    }
    .mb-10 {
        margin-bottom: 2.5rem;
    }
    .mb-6 {
        margin-bottom: 1.5rem;
    }
    .pt-6 {
        padding-top: 1.5rem;
    }
    .border-b {
        border-bottom: 1px solid var(--border);
    }
    .border-t {
        border-top: 1px solid var(--border);
    }

    .glass-card {
        background: var(--glass);
        backdrop-filter: blur(8px);
        border: 1px solid var(--border);
    }

    .chart-header .btn-xs {
        padding: 0.25rem 0.5rem;
        font-size: 0.75rem;
        font-weight: 600;
        background: transparent;
        border: 1px solid var(--border);
        border-radius: 4px;
        color: var(--text-muted);
    }

    .chart-header .btn-xs.active {
        background: var(--primary);
        color: white;
        border-color: var(--primary);
    }

    .chart-container {
        height: 300px;
    }
    .chart-container-donut {
        height: 200px;
    }

    .mini-progress-bar {
        width: 60px;
        height: 6px;
        background: var(--bg-main);
        border-radius: 3px;
        overflow: hidden;
    }

    .fill {
        height: 100%;
        background: var(--primary);
    }

    @media (max-width: 1024px) {
        .analytics-grid {
            grid-template-columns: 1fr;
        }
        .col-span-3,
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
    }
</style>
