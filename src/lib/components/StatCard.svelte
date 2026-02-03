<script lang="ts">
    interface Props {
        title: string;
        value: number | string;
        icon: any;
        color?: string;
        trend?: string;
    }

    let {
        title,
        value,
        icon: Icon,
        color = "var(--primary)",
        trend,
    }: Props = $props();
</script>

<div class="card stat-card flex items-center gap-4">
    <div class="icon-container" style="--icon-color: {color}">
        <Icon size={24} />
    </div>
    <div class="stat-info">
        <p class="text-muted text-sm font-medium">{title}</p>
        <div class="flex items-center gap-2">
            <h3 class="stat-value">{value}</h3>
            {#if trend}
                <span class="trend {trend.startsWith('+') ? 'up' : 'down'}"
                    >{trend}</span
                >
            {/if}
        </div>
    </div>
</div>

<style>
    .stat-card {
        padding: 1.25rem;
    }

    .icon-container {
        width: 48px;
        height: 48px;
        background: color-mix(in srgb, var(--icon-color), transparent 85%);
        color: var(--icon-color);
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .stat-value {
        font-size: 1.5rem;
        font-weight: 700;
    }

    .trend {
        font-size: 0.75rem;
        font-weight: 600;
        padding: 0.125rem 0.375rem;
        border-radius: 4px;
    }

    .trend.up {
        background: rgba(16, 185, 129, 0.1);
        color: #10b981;
    }

    .trend.down {
        background: rgba(239, 68, 68, 0.1);
        color: #ef4444;
    }
</style>
