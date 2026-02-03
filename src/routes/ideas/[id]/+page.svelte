<script lang="ts">
    import { page } from "$app/stores";
    import { mockIdeas } from "$lib/data";
    import {
        ThumbsUp,
        Star,
        MessageSquare,
        Calendar,
        User,
        ChevronLeft,
        Send,
        ShieldCheck,
        Share2,
    } from "lucide-svelte";

    const ideaId = $page.params.id;
    let idea = $state(mockIdeas.find((i) => i.id === ideaId) || mockIdeas[0]);

    let feedbackText = $state("");
    let rating = $state(0);
    let isValid = $state<boolean | null>(null);
    let hasVoted = $state(false);

    function submitFeedback() {
        alert("Thank you for your feedback!");
        feedbackText = "";
    }

    function handleUpvote() {
        if (!hasVoted) {
            idea.votes += 1;
            hasVoted = true;
        } else {
            idea.votes -= 1;
            hasVoted = false;
        }
    }
</script>

<div class="idea-details-page py-12">
    <div class="container">
        <a
            href="/browse"
            class="flex items-center gap-1 text-sm text-muted hover:text-primary mb-8"
        >
            <ChevronLeft size={16} />
            Back to Board
        </a>

        <div class="details-layout grid grid-cols-3 gap-10">
            <!-- Main Content -->
            <div class="col-span-2 flex flex-col gap-8">
                <header>
                    <div class="flex items-center gap-3 mb-4">
                        <span class="badge bg-primary text-white"
                            >{idea.status}</span
                        >
                        <span class="text-muted">•</span>
                        <span class="text-sm text-muted">{idea.category}</span>
                    </div>
                    <h1>{idea.title}</h1>
                    <div class="meta flex gap-6 mt-4 text-sm text-muted">
                        <div class="flex items-center gap-1">
                            <User size={14} />
                            {idea.author}
                        </div>
                        <div class="flex items-center gap-1">
                            <Calendar size={14} />
                            {idea.createdAt}
                        </div>
                    </div>
                </header>

                <section class="card content-card">
                    <div class="content-section">
                        <h3>Problem Statement</h3>
                        <p class="mt-2 text-lg leading-relaxed">
                            {idea.problem}
                        </p>
                    </div>

                    <div class="content-section mt-8 pt-8 border-t">
                        <h3>Proposed Solution</h3>
                        <p class="mt-2 text-lg leading-relaxed">
                            {idea.solution}
                        </p>
                    </div>

                    <div class="content-section mt-8 pt-8 border-t">
                        <h3>Target Audience</h3>
                        <p class="mt-2 text-lg leading-relaxed">
                            {idea.audience}
                        </p>
                    </div>
                </section>

                <!-- Feedback Section -->
                <section id="feedback" class="feedback-section">
                    <h2 class="mb-6">Community Feedback</h2>
                    <div class="card glass-card flex flex-col gap-6">
                        <div class="validation-prompt">
                            <p class="font-bold mb-3">
                                Is this a problem worth solving?
                            </p>
                            <div class="flex gap-4">
                                <button
                                    onclick={() => (isValid = true)}
                                    class="btn {isValid === true
                                        ? 'btn-primary'
                                        : 'btn-outline'} flex-1"
                                >
                                    Yes, definitely
                                </button>
                                <button
                                    onclick={() => (isValid = false)}
                                    class="btn {isValid === false
                                        ? 'btn-danger'
                                        : 'btn-outline'} flex-1"
                                >
                                    Not really
                                </button>
                            </div>
                        </div>

                        <div class="rating-input">
                            <p class="font-bold mb-3">
                                How would you rate this solution?
                            </p>
                            <div class="flex gap-2">
                                {#each Array(5) as _, i}
                                    <button
                                        onclick={() => (rating = i + 1)}
                                        class="star-btn {rating > i
                                            ? 'active'
                                            : ''}"
                                    >
                                        <Star
                                            size={24}
                                            fill={rating > i
                                                ? "currentColor"
                                                : "none"}
                                        />
                                    </button>
                                {/each}
                            </div>
                        </div>

                        <div class="comment-input">
                            <textarea
                                bind:value={feedbackText}
                                placeholder="Share your thoughts, suggestions, or concerns..."
                                rows="4"
                                class="form-input"
                            ></textarea>
                            <button
                                onclick={submitFeedback}
                                class="btn btn-primary mt-4 w-full"
                                disabled={!feedbackText &&
                                    !rating &&
                                    isValid === null}
                            >
                                <Send size={18} />
                                Submit Feedback
                            </button>
                        </div>
                    </div>
                </section>
            </div>

            <!-- Sidebar -->
            <div class="col-span-1">
                <aside class="sticky-sidebar flex flex-col gap-6">
                    <div class="card stats-sidebar-card">
                        <h3>Idea Maturity</h3>
                        <div class="stats-list mt-6 flex flex-col gap-4">
                            <div class="detail-stat">
                                <div class="flex justify-between mb-1">
                                    <span class="text-sm text-muted"
                                        >Interest Score</span
                                    >
                                    <span class="text-sm font-bold">85%</span>
                                </div>
                                <div class="progress-bar">
                                    <div class="fill" style="width: 85%"></div>
                                </div>
                            </div>
                            <div class="detail-stat">
                                <div class="flex justify-between mb-1">
                                    <span class="text-sm text-muted"
                                        >Community Validation</span
                                    >
                                    <span class="text-sm font-bold">High</span>
                                </div>
                                <div class="progress-bar">
                                    <div
                                        class="fill green"
                                        style="width: 92%"
                                    ></div>
                                </div>
                            </div>
                        </div>

                        <div class="grid grid-cols-3 gap-2 mt-8">
                            <div class="stat-box text-center">
                                <span class="block text-xl font-bold"
                                    >{idea.votes}</span
                                >
                                <span class="text-xs text-muted">Votes</span>
                            </div>
                            <div class="stat-box text-center">
                                <span class="block text-xl font-bold"
                                    >{idea.rating}</span
                                >
                                <span class="text-xs text-muted">Rating</span>
                            </div>
                            <div class="stat-box text-center">
                                <span class="block text-xl font-bold"
                                    >{idea.feedbackCount}</span
                                >
                                <span class="text-xs text-muted">Feedback</span>
                            </div>
                        </div>

                        <button
                            onclick={handleUpvote}
                            class="btn {hasVoted
                                ? 'btn-primary'
                                : 'btn-outline'} w-full mt-8"
                        >
                            <ThumbsUp
                                size={18}
                                fill={hasVoted ? "currentColor" : "none"}
                            />
                            {hasVoted ? "Upvoted" : "Upvote this Idea"}
                        </button>
                    </div>

                    <div class="card actions-card">
                        <h3>Actions</h3>
                        <div class="flex flex-col gap-3 mt-4">
                            <button
                                class="btn btn-outline w-full justify-start"
                            >
                                <Share2 size={18} /> Share Report
                            </button>
                            <button
                                class="btn btn-outline w-full justify-start"
                            >
                                <ShieldCheck size={18} /> Follow Updates
                            </button>
                        </div>
                    </div>
                </aside>
            </div>
        </div>
    </div>
</div>

<style>
    .col-span-2 {
        grid-column: span 2 / span 2;
    }
    .col-span-1 {
        grid-column: span 1 / span 1;
    }
    .mt-8 {
        margin-top: 2rem;
    }
    .mb-8 {
        margin-bottom: 2rem;
    }
    .mb-6 {
        margin-bottom: 1.5rem;
    }
    .pt-8 {
        padding-top: 2rem;
    }
    .border-t {
        border-top: 1px solid var(--border);
    }

    .content-card {
        padding: 2.5rem;
    }

    .glass-card {
        background: var(--glass);
        backdrop-filter: blur(8px);
        border: 1px solid var(--border);
        padding: 2rem;
    }

    .star-btn {
        background: transparent;
        color: var(--text-muted);
        transition: var(--transition);
    }

    .star-btn:hover,
    .star-btn.active {
        color: var(--accent);
        transform: scale(1.1);
    }

    .form-input {
        width: 100%;
        padding: 1rem;
        background: var(--bg-main);
        border: 1px solid var(--border);
        border-radius: var(--radius);
        color: var(--text-main);
    }

    .progress-bar {
        height: 8px;
        background: var(--bg-main);
        border-radius: 4px;
        overflow: hidden;
    }

    .fill {
        height: 100%;
        background: var(--primary);
    }

    .fill.green {
        background: var(--secondary);
    }

    .stat-box {
        padding: 0.75rem 0.25rem;
        background: var(--bg-main);
        border-radius: 8px;
    }

    .btn-danger {
        background: transparent;
        border: 1px solid var(--danger);
        color: var(--danger);
    }

    .btn-danger:hover {
        background: var(--danger);
        color: white;
    }

    .sticky-sidebar {
        position: sticky;
        top: 100px;
    }

    @media (max-width: 1024px) {
        .details-layout {
            grid-template-columns: 1fr;
        }
        .col-span-2,
        .col-span-1 {
            grid-column: span 1 / span 1;
        }
    }
</style>
