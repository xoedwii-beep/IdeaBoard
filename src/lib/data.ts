export interface Idea {
    id: string;
    title: string;
    category: 'Tech' | 'Business' | 'Social' | 'Product' | 'Health';
    problem: string;
    solution: string;
    audience: string;
    status: 'Submitted' | 'Under Review' | 'Validated' | 'Archived' | 'Rejected';
    votes: number;
    rating: number;
    feedbackCount: number;
    createdAt: string;
    author: string;
}

export const mockIdeas: Idea[] = [
    {
        id: 'ID-1001',
        title: 'AI-Powered Personal Waste Sorter',
        category: 'Tech',
        problem: 'People struggle to correctly categorize household waste for recycling.',
        solution: 'A smart bin attachment with a camera that identifies waste and points to the correct bin.',
        audience: 'Eco-conscious households and municipalities.',
        status: 'Validated',
        votes: 245,
        rating: 4.8,
        feedbackCount: 42,
        createdAt: '2026-01-15',
        author: 'Sarah Chen'
    },
    {
        id: 'ID-1002',
        title: 'Micro-Market for Local Artisans',
        category: 'Business',
        problem: 'Local artisans lack a platform to sell small quantities without high fees.',
        solution: 'A hyper-local marketplace focused on neighborhood delivery and community hubs.',
        audience: 'Independent creators and community supporters.',
        status: 'Under Review',
        votes: 128,
        rating: 4.2,
        feedbackCount: 15,
        createdAt: '2026-01-20',
        author: 'James Wilson'
    },
    {
        id: 'ID-1003',
        title: 'Virtual Study Pods',
        category: 'Social',
        problem: 'Remote students feel isolated and lack accountability while studying.',
        solution: '24/7 moderated virtual rooms with pomodoro timers and peer support.',
        audience: 'University students and lifelong learners.',
        status: 'Submitted',
        votes: 89,
        rating: 3.9,
        feedbackCount: 8,
        createdAt: '2026-02-01',
        author: 'Elena Rodriguez'
    },
    {
        id: 'ID-1004',
        title: 'Decentralized Energy Sharing Network',
        category: 'Tech',
        problem: 'Home solar owners have excess energy they can\'t easily trade with neighbors.',
        solution: 'A blockchain-based platform for P2P energy trading within local grids.',
        audience: 'Solar-equipped households and green energy advocates.',
        status: 'Validated',
        votes: 412,
        rating: 4.9,
        feedbackCount: 64,
        createdAt: '2025-12-10',
        author: 'Marcus Thorne'
    },
    {
        id: 'ID-1005',
        title: 'Mental Health First Aid Kit for Work',
        category: 'Health',
        problem: 'Traditional first aid kits in offices ignore psychological wellbeing.',
        solution: 'A curated box of tools, guides, and resources for managing stress/anxiety in real-time.',
        audience: 'HR managers and corporate teams.',
        status: 'Archived',
        votes: 56,
        rating: 3.5,
        feedbackCount: 4,
        createdAt: '2025-11-20',
        author: 'David Loe'
    }
];

export const getStats = () => {
    return {
        total: mockIdeas.length,
        underReview: mockIdeas.filter(i => i.status === 'Under Review').length,
        validated: mockIdeas.filter(i => i.status === 'Validated').length,
        archived: mockIdeas.filter(i => i.status === 'Archived').length
    };
};
