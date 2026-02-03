<script lang="ts">
    import IdeaCard from "$lib/components/IdeaCard.svelte";
    import { mockIdeas } from "$lib/data";
    import { Search, Filter, SlidersHorizontal } from "lucide-svelte";

    let searchQuery = $state("");
    let selectedCategory = $state("All");
    let selectedStatus = $state("All");

    const categories = [
        "All",
        "Tech",
        "Business",
        "Social",
        "Product",
        "Health",
    ];
    const statuses = [
        "All",
        "Submitted",
        "Under Review",
        "Validated",
        "Archived",
    ];

    let filteredIdeas = $derived(
        mockIdeas.filter((idea) => {
            const matchesSearch =
                idea.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                idea.problem.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesCategory =
                selectedCategory === "All" ||
                idea.category === selectedCategory;
            const matchesStatus =
                selectedStatus === "All" || idea.status === selectedStatus;

            return matchesSearch && matchesCategory && matchesStatus;
        }),
    );
</script>

<div class="browse-page py-12">
    <div class="container">
        <header class="mb-10">
            <h1 class="">Explore Ideas</h1>
            <p class="text-muted">
                Discover the next big thing or find inspiration for your own
                project.
            </p>
        </header>

        <div class="board-layout flex gap-8">
            <!-- Sidebar Filters -->
            <aside class="filters-sidebar w-64 flex flex-col gap-8">
                <div class="search-box relative">
                    <Search
                        class="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                        size={18}
                    />
                    <input
                        type="text"
                        bind:value={searchQuery}
                        placeholder="Search ideas..."
                        class="form-input pl-10"
                    />
                </div>

                <div class="filter-group">
                    <label class="flex items-center gap-2 mb-3">
                        <Filter size={16} />
                        <span>Category</span>
                    </label>
                    <div class="filter-options flex flex-col gap-2">
                        {#each categories as category}
                            <button
                                onclick={() => (selectedCategory = category)}
                                class="filter-btn {selectedCategory === category
                                    ? 'active'
                                    : ''}"
                            >
                                {category}
                            </button>
                        {/each}
                    </div>
                </div>

                <div class="filter-group">
                    <label class="flex items-center gap-2 mb-3">
                        <SlidersHorizontal size={16} />
                        <span>Status</span>
                    </label>
                    <div class="filter-options flex flex-col gap-2">
                        {#each statuses as status}
                            <button
                                onclick={() => (selectedStatus = status)}
                                class="filter-btn {selectedStatus === status
                                    ? 'active'
                                    : ''}"
                            >
                                {status}
                            </button>
                        {/each}
                    </div>
                </div>
            </aside>

            <!-- Results Grid -->
            <main class="results-area flex-1">
                <div
                    class="results-header flex justify-between items-center mb-6"
                >
                    <p class="text-sm text-muted font-medium">
                        Showing {filteredIdeas.length} ideas
                    </p>
                    <div class="sort-selector flex items-center gap-2">
                        <span class="text-sm">Sort by:</span>
                        <select
                            class="text-sm bg-transparent border-none font-bold text-primary cursor-pointer outline-none"
                        >
                            <option>Newest</option>
                            <option>Popularity</option>
                            <option>Highest Rated</option>
                        </select>
                    </div>
                </div>

                {#if filteredIdeas.length > 0}
                    <div class="grid grid-cols-2 md-grid-cols-1 gap-6">
                        {#each filteredIdeas as idea}
                            <IdeaCard {idea} />
                        {/each}
                    </div>
                {:else}
                    <div class="card empty-state text-center py-20">
                        <p class="text-lg font-bold">No ideas found</p>
                        <p class="text-muted mt-1">
                            Try adjusting your filters or search terms.
                        </p>
                        <button
                            class="btn btn-outline mt-6"
                            onclick={() => {
                                searchQuery = "";
                                selectedCategory = "All";
                                selectedStatus = "All";
                            }}
                        >
                            Clear All Filters
                        </button>
                    </div>
                {/if}
            </main>
        </div>
    </div>
</div>

<style>
    .w-64 {
        width: 16rem;
    }
    .relative {
        position: relative;
    }
    .absolute {
        position: absolute;
    }
    .pl-10 {
        padding-left: 2.5rem;
    }
    .\-translate-y-1\/2 {
        transform: translateY(-50%);
    }
    .top-1\/2 {
        top: 50%;
    }
    .left-3 {
        left: 0.75rem;
    }
    .md-grid-cols-1 {
        grid-template-columns: 1fr;
    }
    .flex-1 {
        flex: 1;
    }
    .mb-3 {
        margin-bottom: 0.75rem;
    }

    .filter-btn {
        text-align: left;
        padding: 0.5rem 0.75rem;
        border-radius: 8px;
        font-size: 0.875rem;
        font-weight: 500;
        background: transparent;
        color: var(--text-muted);
        transition: var(--transition);
    }

    .filter-btn:hover {
        background: var(--bg-card);
        color: var(--text-main);
    }

    .filter-btn.active {
        background: var(--primary);
        color: white;
    }

    .form-input {
        width: 100%;
        padding: 0.75rem 1rem;
        background: var(--bg-card);
        border: 1px solid var(--border);
        border-radius: var(--radius);
        color: var(--text-main);
    }

    @media (max-width: 768px) {
        .board-layout {
            flex-direction: column;
        }
        .filters-sidebar {
            width: 100%;
        }
        .grid-cols-2 {
            grid-template-columns: 1fr;
        }
    }
</style>
