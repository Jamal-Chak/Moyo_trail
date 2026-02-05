export interface BlogPost {
    title: string;
    slug: string;
    excerpt: string;
    content: string;
    image: string;
    author: string;
}

export const blogPosts: BlogPost[] = [
    {
        title: "How to Choose the Right Tent for Your Next Adventure",
        slug: "how-to-choose-the-right-tent",
        excerpt: "Choosing the right tent can make or break your camping trip. Learn about different types, materials, and features.",
        content: `
# How to Choose the Right Tent

A tent is your home away from home. When choosing one, consider these factors:

### 1. Capacity
Tent makers rate tents by the number of people who can sleep inside. If you want more space, consider a tent rated for one person more than your actual headcount.

### 2. Seasonality
Most tents are 3-season, suitable for spring, summer, and fall. If you're camping in extreme winter conditions, you'll need a 4-season tent.

### 3. Weight and Size
If you're backpacking, weight is critical. For car camping, you can prioritize comfort and interior space.

### 4. Features
* **Rainfly**: A waterproof cover that goes over the tent.
* **Vestibules**: Storage areas outside the main sleeping area.
* **Ventilation**: Essential to prevent condensation.
        `,
        image: "https://images.unsplash.com/photo-1510312305653-8ed496efbe75?w=800&q=80",
        author: "MOYO Trail Team"
    },
    {
        title: "Camping Checklist for Beginners",
        slug: "camping-checklist-for-beginners",
        excerpt: "First time camping? Don't forget the essentials. Here is a comprehensive list to get you started.",
        content: `
# Camping Checklist for Beginners

Packing for your first camping trip? Here are the essentials:

### Shelter and Sleeping
* Tent (and stakes)
* Sleeping bags
* Sleeping mats or air mattresses
* Pillows

### Kitchen and Cooking
* Camp stove and fuel
* Cookware and utensils
* Cooler and ice
* Water bottles

### Personal Items
* Flashlight or headlamp
* First-aid kit
* Sunscreen and insect repellent
* Multi-tool or knife
        `,
        image: "https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=800&q=80",
        author: "MOYO Trail Team"
    },
    {
        title: "5 Essential Gear Items for Your First African Safari",
        slug: "essential-safari-gear",
        excerpt: "Heading to the bush? Make sure you have these 5 items to make the most of your safari experience.",
        content: `
# 5 Essential Gear Items for Your First African Safari

An African safari is a bucket-list experience. Here's what you shouldn't leave behind:

### 1. High-Quality Binoculars
Wildlife isn't always right next to the vehicle. A good pair of 8x42 binoculars will help you see the leopard in the tree or the birds across the river.

### 2. Neutral-Colored Clothing
Khaki, olive, and tan aren't just for style—they help you blend into the environment and don't attract tsetse flies like blue or black does.

### 3. A Wide-Brimmed Hat
The African sun is unforgiving. A hat with a brim protects your face, ears, and neck.

### 4. Portable Power Bank
Between photos and videos, your battery will drain quickly. Bringing a rugged power bank ensures you never miss the shot.

### 5. Multi-Tool
From tightening a tripod screw to opening a cold beverage at sunset, a multi-tool is a safari essential.
        `,
        image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800&q=80",
        author: "MOYO Trail Team"
    },
    {
        title: "How to Pack for a Weekend Hike",
        slug: "packing-for-weekend-hike",
        excerpt: "Efficiency is key when packing for a multi-day hike. Learn how to balance weight and essentials.",
        content: `
# How to Pack for a Weekend Hike

Packing for a weekend on the trails requires a balance of safety, comfort, and weight.

### The 10 Essentials
Always carry the basics: navigation, sun protection, insulation, illumination, first-aid, fire, repair tools, nutrition, hydration, and emergency shelter.

### Layering System
Pack moisture-wicking base layers, an insulating mid-layer, and a waterproof outer shell. Avoid cotton at all costs.

### Footwear
Ensure your boots are broken in before you leave. Pack extra moisture-wicking socks to keep your feet dry and blister-free.

### Food and Water
Plan for 2500-4000 calories per day depending on the difficulty. Carry at least 2 liters of water and a way to purify more.
        `,
        image: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&q=80",
        author: "MOYO Trail Team"
    }
];
