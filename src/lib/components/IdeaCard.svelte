<script lang="ts">
    import type { Idea } from "$lib/data";
    import {
        Star,
        MessageSquare,
        ThumbsUp,
        ChevronRight,
        User,
    } from "lucide-svelte";

    interface Props {
        idea: Idea;
    }

    let { idea }: Props = $props();

    const statusColors = {
        Submitted: "#64748b",
        "Under Review": "#f59e0b",
        Validated: "#10b981",
        Archived: "#94a3b8",
        Rejected: "#ef4444",
    };
</script>

<div class="card idea-card flex flex-col gap-4">
    <div class="card-header flex justify-between items-start">
        <span
            class="badge"
            style="background: color-mix(in srgb, {statusColors[
                idea.status
            ]}, transparent 85%); color: {statusColors[idea.status]}"
        >
            {idea.status}
        </span>
        <span class="text-xs text-muted font-medium">{idea.id}</span>
    </div>

    <div class="card-body">
        <h3 class="idea-title">{idea.title}</h3>
        <p class="idea-problem text-muted text-sm line-clamp-2">
            {idea.problem}
        </p>
    </div>

    <div class="category-tag">
        <span class="text-xs font-semibold text-primary">{idea.category}</span>
    </div>

    <div
        class="card-footer flex justify-between items-center pt-4 border-t mt-auto"
    >
        <div class="stats flex gap-4">
            <div class="stat flex items-center gap-1 text-muted">
                <ThumbsUp size={14} />
                <span class="text-xs font-medium">{idea.votes}</span>
            </div>
            <div class="stat flex items-center gap-1 text-muted">
                <Star size={14} fill="currentColor" class="text-accent" />
                <span class="text-xs font-medium">{idea.rating}</span>
            </div>
            <div class="stat flex items-center gap-1 text-muted">
                <MessageSquare size={14} />
                <span class="text-xs font-medium">{idea.feedbackCount}</span>
            </div>
        </div>
        <a
            href="/ideas/{idea.id}"
            class="btn-icon-small"
            aria-label="View Details"
        >
            <ChevronRight size={18} />
        </a>
    </div>
</div>

<style>
    .idea-card {
        height: 100%;
        cursor: default;
    }

    .idea-title {
        margin: 0.5rem 0;
        font-size: 1.125rem;
    }

    .line-clamp-2 {
        display: -webkit-box;
        -webkit-line-clamp: 2;
        line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
    }

    .border-t {
        border-top: 1px solid var(--border);
    }

    .btn-icon-small {
        width: 32px;
        height: 32px;
        border-radius: 8px;
        background: var(--bg-main);
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--text-muted);
        transition: var(--transition);
    }

    .btn-icon-small:hover {
        background: var(--primary);
        color: white;
    }

    .category-tag {
        background: var(--bg-main);
        display: inline-block;
        padding: 0.125rem 0.5rem;
        border-radius: 4px;
        width: fit-content;
    }
</style>
