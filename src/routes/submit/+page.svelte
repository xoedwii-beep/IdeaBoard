<script lang="ts">
    import { Lightbulb, Send, Info } from "lucide-svelte";
    import { theme } from "$lib/theme";

    let title = $state("");
    let category = $state("Tech");
    let problem = $state("");
    let solution = $state("");
    let audience = $state("");
    let id = $derived(
        title
            ? "ID-" + Math.random().toString(36).substr(2, 4).toUpperCase()
            : "PENDING",
    );

    function handleSubmit(e: SubmitEvent) {
        e.preventDefault();
        alert("Idea submitted successfully with ID: " + id);
        // In a real app, we would push to a store or API
    }
</script>

<div class="submit-page py-12">
    <div class="container max-w-2xl">
        <header class="mb-10 text-center">
            <div class="icon-orb mx-auto mb-4">
                <Lightbulb size={40} class="text-primary" />
            </div>
            <h1 class="">Share Your Idea</h1>
            <p class="text-muted mt-2">
                The first step to validation is getting it out there.
            </p>
        </header>

        <form onsubmit={handleSubmit} class="card flex flex-col gap-6">
            <div class="form-group">
                <label for="title" class="flex justify-between">
                    <span>Idea Title</span>
                    <span class="text-xs text-muted">ID: {id}</span>
                </label>
                <input
                    type="text"
                    id="title"
                    bind:value={title}
                    placeholder="e.g. Smart Gardening Assistant"
                    required
                    class="form-input"
                />
            </div>

            <div class="form-group">
                <label for="category">Category</label>
                <select id="category" bind:value={category} class="form-input">
                    <option>Tech</option>
                    <option>Business</option>
                    <option>Social</option>
                    <option>Product</option>
                    <option>Health</option>
                </select>
            </div>

            <div class="form-group">
                <label for="problem">Problem Statement</label>
                <textarea
                    id="problem"
                    bind:value={problem}
                    placeholder="What problem are you solving?"
                    rows="3"
                    required
                    class="form-input"
                ></textarea>
                <p class="helper-text">
                    <Info size={12} /> Describe the pain points clearly.
                </p>
            </div>

            <div class="form-group">
                <label for="solution">Proposed Solution</label>
                <textarea
                    id="solution"
                    bind:value={solution}
                    placeholder="How does your idea solve it?"
                    rows="4"
                    required
                    class="form-input"
                ></textarea>
            </div>

            <div class="form-group">
                <label for="audience">Target Audience</label>
                <input
                    type="text"
                    id="audience"
                    bind:value={audience}
                    placeholder="Who is this for?"
                    required
                    class="form-input"
                />
            </div>

            <div class="form-footer pt-4 border-t flex flex-col gap-4">
                <div class="terms flex items-start gap-2 text-xs text-muted">
                    <input type="checkbox" required id="consent" />
                    <label for="consent"
                        >I understand that this idea will be public and open for
                        feedback and validation.</label
                    >
                </div>
                <button
                    type="submit"
                    class="btn btn-primary w-full py-4 text-lg"
                >
                    <Send size={20} />
                    Submit Idea for Review
                </button>
            </div>
        </form>
    </div>
</div>

<style>
    .mx-auto {
        margin-left: auto;
        margin-right: auto;
    }
    .max-w-2xl {
        max-width: 42rem;
    }

    .icon-orb {
        width: 80px;
        height: 80px;
        background: color-mix(in srgb, var(--primary), transparent 90%);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        border: 1px solid color-mix(in srgb, var(--primary), transparent 80%);
    }

    .form-group {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
    }

    label {
        font-size: 0.875rem;
        font-weight: 600;
    }

    .form-input {
        width: 100%;
        padding: 0.75rem 1rem;
        background: var(--bg-main);
        border: 1px solid var(--border);
        border-radius: var(--radius);
        color: var(--text-main);
        transition: var(--transition);
    }

    .form-input:focus {
        outline: none;
        border-color: var(--primary);
        box-shadow: 0 0 0 2px
            color-mix(in srgb, var(--primary), transparent 80%);
    }

    .helper-text {
        font-size: 0.75rem;
        color: var(--text-muted);
        display: flex;
        align-items: center;
        gap: 0.25rem;
    }

    .border-t {
        border-top: 1px solid var(--border);
    }

    @media (max-width: 640px) {
        .container {
            padding: 0 1rem;
        }
    }
</style>
