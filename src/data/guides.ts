export interface Guide {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  category: string;
  readTime: string;
  summary: string;
  sections: { heading: string; body: string }[];
  relatedServiceSlug: string;
  relatedServiceLabel: string;
}

export const guides: Guide[] = [
  {
    slug: 'why-kitchen-drain-keeps-clogging',
    title: 'Why Does My Kitchen Drain Keep Clogging?',
    metaTitle: "Why Does My Kitchen Drain Keep Clogging? | Benny's Plumbing LLC",
    metaDescription: 'Learn why kitchen sinks clog repeatedly in Arizona homes, what causes grease buildup, and when to call a professional plumber for drain cleaning.',
    category: 'Drain Cleaning',
    readTime: '4 min read',
    summary: 'Repeated kitchen sink clogs usually mean grease, soap residue, or food debris has built up further down the branch line than a plunger or store-bought cleaner can reach.',
    sections: [
      {
        heading: 'Grease and Cooking Oils Solidify Inside Pipes',
        body: 'Even when rinsed with hot water, cooking oils, butter, and meat fats cool down inside your drain line and coat the pipe walls. Over time, that sticky layer traps coffee grounds, starches, and soap residue until water slows to a crawl.',
      },
      {
        heading: 'Garbage Disposal Habits Matter',
        body: 'Fibrous vegetables, eggshells, pasta, and rice expand or tangle inside the disposal and trap arm. Running cold water while using the disposal helps keep fats solid so they flush through instead of smearing along the pipe.',
      },
      {
        heading: 'When Store-Bought Cleaners Make It Worse',
        body: 'Chemical drain openers rarely clear a full grease blockage and can generate heat that damages older PVC or corrodes metal traps. Professional mechanical snaking clears the full diameter of the line safely.',
      },
    ],
    relatedServiceSlug: 'drain-cleaning',
    relatedServiceLabel: 'Drain Cleaning in Glendale, AZ',
  },
  {
    slug: 'when-to-call-for-sewer-line-repair',
    title: 'When Should You Call a Professional for Sewer Line Repair?',
    metaTitle: "When to Call for Sewer Line Repair | Benny's Plumbing LLC",
    metaDescription: 'Recognize the early warning signs of a main sewer line problem—multiple slow drains, gurgling toilets, and sewage odors—before a backup occurs.',
    category: 'Sewer Line Repair',
    readTime: '4 min read',
    summary: 'If more than one fixture backs up at the same time, the issue is usually in your main sewer line rather than a single sink or tub.',
    sections: [
      {
        heading: 'Multiple Fixtures Backing Up Together',
        body: 'When flushing a toilet causes water to gurgle in the shower or tub, wastewater cannot move past a restriction in the main sewer line.',
      },
      {
        heading: 'Tree Roots and Shifting Arizona Soil',
        body: 'In older Glendale, Peoria, and Phoenix neighborhoods, desert trees seek moisture from tiny pipe joints. Over time, roots and soil movement can crack or offset clay and cast-iron sewer pipes.',
      },
      {
        heading: 'Persistent Odors or Wet Yard Spots',
        body: 'A sewer smell near floor drains or an unusually green, soggy patch in the yard can point to a cracked or leaking main line that needs prompt inspection.',
      },
    ],
    relatedServiceSlug: 'sewer-line-repair',
    relatedServiceLabel: 'Sewer Line Repair in Glendale, AZ',
  },
  {
    slug: 'water-heater-repair-vs-replacement',
    title: 'Water Heater Repair vs. Replacement: What Should You Choose?',
    metaTitle: "Water Heater Repair vs. Replacement | Benny's Plumbing LLC",
    metaDescription: 'Not sure whether to repair or replace your water heater? Compare age, tank leaks, sediment buildup, and repair costs for Arizona homes.',
    category: 'Water Heaters',
    readTime: '5 min read',
    summary: 'A failing thermostat or heating element is often a straightforward repair, while a leaking tank or unit over 10 years old usually points toward replacement.',
    sections: [
      {
        heading: 'When Repair Makes Sense',
        body: 'If your water heater is under 8 years old and the tank itself is dry, issues like a faulty gas valve, pilot assembly, thermostat, or heating element can typically be repaired.',
      },
      {
        heading: 'When Replacement Is the Safer Choice',
        body: 'Once a storage tank begins leaking from the bottom seam due to internal corrosion, it cannot be patched. Replacing the unit prevents water damage to your garage or utility closet.',
      },
      {
        heading: 'How Hard Water Affects Lifespan',
        body: 'Maricopa County hard water accelerates mineral sediment at the bottom of the tank, making water heaters work harder and wear out faster without periodic flushing.',
      },
    ],
    relatedServiceSlug: 'water-heater-repair',
    relatedServiceLabel: 'Water Heater Repair in Glendale, AZ',
  },
  {
    slug: 'what-causes-low-water-pressure',
    title: 'What Causes Low Water Pressure in a House?',
    metaTitle: "What Causes Low Water Pressure in a House? | Benny's Plumbing LLC",
    metaDescription: 'Discover why water pressure drops in one faucet or the whole house—from clogged aerators and failing pressure regulators to hidden pipe leaks.',
    category: 'Plumbing Repair',
    readTime: '4 min read',
    summary: 'Low pressure at a single faucet is often a clogged aerator, while low pressure throughout the entire house points to a pressure regulator, shutoff valve, or hidden leak.',
    sections: [
      {
        heading: 'Single-Fixture vs. Whole-Home Pressure Drops',
        body: 'If only one bathroom sink is weak, mineral scale in the aerator or cartridge is the likely culprit. If every tap is weak, check the main shutoff valve and pressure-reducing valve (PRV).',
      },
      {
        heading: 'Failing Pressure Regulators',
        body: 'Many Valley homes rely on a PRV to keep street pressure safe for household pipes. When a PRV wears out, pressure can drop suddenly or spike dangerously high.',
      },
      {
        heading: 'Hidden Pipe Leaks',
        body: 'A sudden drop in pressure accompanied by a spinning water meter when all fixtures are off can indicate an underground or slab leak.',
      },
    ],
    relatedServiceSlug: 'pipe-repair',
    relatedServiceLabel: 'Pipe Repair in Glendale, AZ',
  },
  {
    slug: 'what-to-do-when-pipe-bursts',
    title: 'What Should You Do When a Water Pipe Bursts?',
    metaTitle: "What to Do When a Water Pipe Bursts | Benny's Plumbing LLC",
    metaDescription: 'Step-by-step actions to protect your home when a pipe bursts: shut off the main water valve, turn off electricity near water, and call a plumber.',
    category: 'Pipe Repair',
    readTime: '3 min read',
    summary: 'Shutting off your main water valve immediately is the single most important step to limit water damage while you wait for a plumber.',
    sections: [
      {
        heading: '1. Shut Off the Main Water Supply',
        body: 'Locate your main shutoff valve—usually near the front hose bib, garage wall, or street-side meter box—and turn it off clockwise (or a quarter-turn for ball valves).',
      },
      {
        heading: '2. Protect Electrical Safety',
        body: 'If water is near outlets, appliances, or your breaker panel, shut off power to the affected area from a dry location before stepping into standing water.',
      },
      {
        heading: '3. Drain Remaining Line Pressure',
        body: 'Open the lowest cold-water faucet in the house to relieve pressure in the pipes and slow down dripping at the break.',
      },
    ],
    relatedServiceSlug: 'pipe-repair',
    relatedServiceLabel: 'Pipe Repair in Glendale, AZ',
  },
  {
    slug: 'tankless-vs-traditional-water-heaters',
    title: 'Tankless vs. Traditional Water Heaters for Arizona Homes',
    metaTitle: "Tankless vs. Traditional Water Heaters | Benny's Plumbing LLC",
    metaDescription: 'Compare tankless and traditional storage water heaters for Arizona households—upfront cost, hot water capacity, lifespan, and maintenance.',
    category: 'Water Heaters',
    readTime: '5 min read',
    summary: 'Traditional tank water heaters have a lower upfront installation cost, while tankless systems save space and provide continuous hot water when properly sized and maintained.',
    sections: [
      {
        heading: 'Traditional Storage Tank Water Heaters',
        body: 'Tank units are straightforward to replace, work with existing gas or electrical hookups, and handle simultaneous fixtures well when sized for your household.',
      },
      {
        heading: 'Tankless Water Heaters',
        body: 'Tankless units heat water on demand, mount cleanly on a wall, and can last longer with annual descaling—especially important in hard-water areas like Glendale.',
      },
      {
        heading: 'Choosing the Right Fit',
        body: 'Your gas line capacity, electrical panel, and peak hot water demand determine which option makes the most sense for your home.',
      },
    ],
    relatedServiceSlug: 'water-heater-installation',
    relatedServiceLabel: 'Water Heater Installation in Glendale, AZ',
  },
  {
    slug: 'how-professional-drain-cleaning-works',
    title: 'How Professional Drain Cleaning Works',
    metaTitle: "How Professional Drain Cleaning Works | Benny's Plumbing LLC",
    metaDescription: 'See how professional plumbers clear stubborn drain clogs using mechanical augers and proper line clearing instead of harsh chemicals.',
    category: 'Drain Cleaning',
    readTime: '4 min read',
    summary: 'Professional drain cleaning removes the actual obstruction and restores full pipe flow without risking chemical damage to your plumbing.',
    sections: [
      {
        heading: 'Diagnosing Where the Clog Sits',
        body: 'A plumber checks whether the blockage is isolated to a P-trap, a branch drain, or the main sewer line so the right cable size and head are used.',
      },
      {
        heading: 'Mechanical Snaking and Augering',
        body: 'Rotating drain cables break through grease, hair, and soap buildup and pull obstructions out of the line rather than punching a temporary hole.',
      },
      {
        heading: 'Testing Flow Before Wrapping Up',
        body: 'After clearing the line, fixtures are tested under full flow to confirm the drain empties smoothly.',
      },
    ],
    relatedServiceSlug: 'drain-cleaning',
    relatedServiceLabel: 'Drain Cleaning in Glendale, AZ',
  },
  {
    slug: 'signs-of-hidden-water-leak',
    title: 'Signs of a Hidden Water Leak in Your Home',
    metaTitle: "Signs of a Hidden Water Leak | Benny's Plumbing LLC",
    metaDescription: 'Spot the early signs of a hidden pipe or slab leak: high water bills, warm floor spots, musty odors, and a moving water meter.',
    category: 'Leak Detection',
    readTime: '4 min read',
    summary: 'Hidden leaks behind walls or beneath concrete slabs often show up on your water bill or floor before you ever see standing water.',
    sections: [
      {
        heading: 'Unexplained Water Bill Increases',
        body: 'If your water usage habits have not changed but your monthly bill jumps, a continuous leak may be running beneath the slab or behind drywall.',
      },
      {
        heading: 'Warm Spots on Tile or Concrete',
        body: 'A hot-water slab leak often warms a specific section of tile or hardwood flooring. You may also hear faint hissing when the house is quiet.',
      },
      {
        heading: 'Checking Your Water Meter',
        body: 'Turn off every faucet, appliance, and irrigation zone, then watch the small leak-indicator dial on your water meter. If it moves, water is escaping somewhere.',
      },
    ],
    relatedServiceSlug: 'leak-detection',
    relatedServiceLabel: 'Leak Detection in Glendale, AZ',
  },
  {
    slug: 'what-causes-repeated-toilet-clogs',
    title: 'What Causes Repeated Toilet Clogs?',
    metaTitle: "What Causes Repeated Toilet Clogs? | Benny's Plumbing LLC",
    metaDescription: 'Find out why a toilet keeps clogging—from flushable wipes and weak flapper flushes to obstructions in the toilet trap or branch line.',
    category: 'Toilet Repair',
    readTime: '3 min read',
    summary: 'A toilet that clogs every few weeks usually has a partial obstruction in the trapway, a weak flush mechanism, or a buildup further down the drain line.',
    sections: [
      {
        heading: 'Items That Should Never Be Flushed',
        body: 'Even wipes labeled "flushable" do not break down like toilet paper and frequently snag in the toilet trap or main drain.',
      },
      {
        heading: 'Weak Flush or Low Tank Water',
        body: 'If the flapper closes too early or the fill valve sets the tank water too low, the bowl lacks the volume needed to clear waste cleanly.',
      },
      {
        heading: 'When a Closet Auger Is Needed',
        body: 'A standard plunger cannot reach deep trap obstructions. A professional closet auger clears the bend without scratching the porcelain.',
      },
    ],
    relatedServiceSlug: 'toilet-repair',
    relatedServiceLabel: 'Toilet Repair in Glendale, AZ',
  },
  {
    slug: 'when-is-sewer-line-replacement-necessary',
    title: 'When Is Sewer Line Replacement Necessary?',
    metaTitle: "When Is Sewer Line Replacement Necessary? | Benny's Plumbing LLC",
    metaDescription: 'Learn when a damaged sewer line can be repaired vs. when collapsed, bellied, or severely root-damaged pipes require replacement.',
    category: 'Sewer Line Repair',
    readTime: '4 min read',
    summary: 'Spot repairs work well for isolated cracks, while collapsed sections, severe bellies, or widespread corrosion often call for replacing the damaged run.',
    sections: [
      {
        heading: 'Isolated Damage vs. Widespread Failure',
        body: 'If a single joint has shifted or cracked, a targeted repair may solve the problem. If the pipe has collapsed in multiple spots, replacement is more reliable.',
      },
      {
        heading: 'Aging Pipe Materials',
        body: 'Older cast-iron and clay sewer lines eventually corrode or become brittle, leading to repeated backups even after snaking.',
      },
      {
        heading: 'Getting an Honest Assessment',
        body: 'A straightforward evaluation helps you weigh a spot repair against long-term replacement so you can make the right call for your property.',
      },
    ],
    relatedServiceSlug: 'sewer-line-repair',
    relatedServiceLabel: 'Sewer Line Repair in Glendale, AZ',
  },
];

export const guideBySlug = (slug: string) => guides.find((g) => g.slug === slug);
