export interface TaskInput {
  description: string;
}

export interface TaskROI {
  description: string;
  roi: number;
  effort: "low" | "medium" | "high";
  category: string;
}

export interface ROIResult {
  tasks: TaskROI[];
  totalROI: number;
  highROITasks: TaskROI[];
  lowROITasks: TaskROI[];
  stopDoingTasks: TaskROI[];
}

// ROI value mappings based on role and keywords
const roiRules = {
  sales: [
    { keywords: ["demo", "demonstration"], value: 25000 },
    { keywords: ["call", "meeting", "presentation"], value: 15000 },
    { keywords: ["proposal", "quote", "contract"], value: 30000 },
    { keywords: ["follow-up", "followup", "email"], value: 5000 },
    { keywords: ["prospecting", "outreach", "cold"], value: 8000 },
  ],
  marketing: [
    { keywords: ["blog", "article", "content"], value: 5000 },
    { keywords: ["campaign", "ads", "advertising"], value: 10000 },
    { keywords: ["email", "newsletter"], value: 3000 },
    { keywords: ["social", "twitter", "linkedin"], value: 2000 },
    { keywords: ["seo", "optimization"], value: 7000 },
    { keywords: ["webinar", "event"], value: 12000 },
  ],
  engineering: [
    { keywords: ["bug", "fix", "issue"], value: 8000 },
    { keywords: ["feature", "new", "build"], value: 20000 },
    { keywords: ["refactor", "optimize"], value: 12000 },
    { keywords: ["deploy", "release"], value: 15000 },
    { keywords: ["review", "pr", "pull request"], value: 4000 },
    { keywords: ["documentation", "docs"], value: 3000 },
    { keywords: ["meeting", "standup"], value: 1000 },
  ],
  "customer success": [
    { keywords: ["onboarding", "training"], value: 12000 },
    { keywords: ["support", "ticket", "help"], value: 5000 },
    { keywords: ["check-in", "checkin", "call"], value: 6000 },
    { keywords: ["renewal", "upsell"], value: 20000 },
    { keywords: ["feedback", "survey"], value: 3000 },
  ],
  product: [
    { keywords: ["research", "interview", "user"], value: 8000 },
    { keywords: ["design", "mockup", "wireframe"], value: 10000 },
    { keywords: ["spec", "requirements", "prd"], value: 12000 },
    { keywords: ["roadmap", "planning"], value: 7000 },
    { keywords: ["analytics", "metrics"], value: 6000 },
  ],
};

// Calculate effort based on common keywords
function calculateEffort(description: string): "low" | "medium" | "high" {
  const lowEffortKeywords = ["email", "review", "check", "update", "small"];
  const highEffortKeywords = ["build", "develop", "create", "design", "launch", "implement"];

  const lowerDesc = description.toLowerCase();

  if (highEffortKeywords.some(keyword => lowerDesc.includes(keyword))) {
    return "high";
  }
  if (lowEffortKeywords.some(keyword => lowerDesc.includes(keyword))) {
    return "low";
  }
  return "medium";
}

// Determine category based on keywords
function determineCategory(description: string, role: string): string {
  const lowerDesc = description.toLowerCase();

  const categories = {
    strategic: ["strategy", "planning", "roadmap", "vision"],
    revenue: ["sales", "revenue", "deal", "contract", "customer"],
    product: ["feature", "product", "development", "design"],
    operational: ["process", "documentation", "meeting", "email"],
    growth: ["marketing", "campaign", "content", "growth"],
  };

  for (const [category, keywords] of Object.entries(categories)) {
    if (keywords.some(keyword => lowerDesc.includes(keyword))) {
      return category;
    }
  }

  return "operational";
}

export function calculateROI(
  tasks: TaskInput[],
  role: string,
  industry: string,
  company: string
): ROIResult {
  const normalizedRole = role.toLowerCase();
  const rules = roiRules[normalizedRole as keyof typeof roiRules] || [];

  // Calculate ROI for each task
  const tasksWithROI: TaskROI[] = tasks.map(task => {
    const lowerDesc = task.description.toLowerCase();
    let roi = 2000; // Default value

    // Find matching rule
    for (const rule of rules) {
      if (rule.keywords.some(keyword => lowerDesc.includes(keyword))) {
        roi = rule.value;
        break;
      }
    }

    // Industry multiplier
    const industryMultipliers: Record<string, number> = {
      "saas": 1.2,
      "enterprise": 1.5,
      "e-commerce": 1.0,
      "finance": 1.3,
      "healthcare": 1.1,
      "education": 0.9,
      "startup": 0.8,
    };

    const multiplier = industryMultipliers[industry.toLowerCase()] || 1.0;
    roi = Math.round(roi * multiplier);

    return {
      description: task.description,
      roi,
      effort: calculateEffort(task.description),
      category: determineCategory(task.description, normalizedRole),
    };
  });

  // Sort by ROI
  const sortedTasks = [...tasksWithROI].sort((a, b) => b.roi - a.roi);

  // Calculate total ROI
  const totalROI = tasksWithROI.reduce((sum, task) => sum + task.roi, 0);

  // Split into high and low ROI (top 50% vs bottom 50%)
  const midpoint = Math.ceil(sortedTasks.length / 2);
  const highROITasks = sortedTasks.slice(0, midpoint);
  const lowROITasks = sortedTasks.slice(midpoint);

  // Identify "stop doing" tasks (low ROI + high effort)
  const stopDoingTasks = tasksWithROI.filter(
    task => task.roi < 5000 && task.effort === "high"
  );

  return {
    tasks: sortedTasks,
    totalROI,
    highROITasks,
    lowROITasks,
    stopDoingTasks,
  };
}

// Generate 30-day roadmap
export interface RoadmapWeek {
  week: number;
  title: string;
  milestones: string[];
  focus: string;
}

export function generateRoadmap(result: ROIResult, role: string): RoadmapWeek[] {
  const topTasks = result.highROITasks.slice(0, 3);

  return [
    {
      week: 1,
      title: "Quick Wins & Foundation",
      focus: "Execute high-ROI tasks immediately",
      milestones: [
        `Complete: ${topTasks[0]?.description || "Top priority task"}`,
        `Start: ${topTasks[1]?.description || "Second priority task"}`,
        "Eliminate low-value meetings",
        "Set up ROI tracking system",
      ],
    },
    {
      week: 2,
      title: "Scale High-Impact Work",
      focus: "Build momentum on valuable activities",
      milestones: [
        `Complete: ${topTasks[1]?.description || "Second priority task"}`,
        `Start: ${topTasks[2]?.description || "Third priority task"}`,
        "Delegate low-ROI operational tasks",
        "Optimize workflow for efficiency",
      ],
    },
    {
      week: 3,
      title: "Process Optimization",
      focus: "Systematize high-ROI activities",
      milestones: [
        `Complete: ${topTasks[2]?.description || "Third priority task"}`,
        "Create templates for repeatable tasks",
        "Automate low-value activities",
        "Review and adjust priorities",
      ],
    },
    {
      week: 4,
      title: "Strategic Review & Scale",
      focus: "Measure results and plan next phase",
      milestones: [
        "Analyze ROI improvements",
        "Document successful processes",
        "Plan next month's priorities",
        "Share insights with team",
      ],
    },
  ];
}

// Generate optimization suggestions
export function generateSuggestions(result: ROIResult): string[] {
  const suggestions: string[] = [];

  if (result.stopDoingTasks.length > 0) {
    suggestions.push(
      `🛑 Stop doing ${result.stopDoingTasks.length} high-effort, low-ROI task(s)`
    );
  }

  const avgHighROI = result.highROITasks.reduce((sum, t) => sum + t.roi, 0) / result.highROITasks.length;
  const avgLowROI = result.lowROITasks.reduce((sum, t) => sum + t.roi, 0) / result.lowROITasks.length;

  if (avgHighROI > avgLowROI * 3) {
    suggestions.push(
      `⚡ Your top tasks are ${Math.round(avgHighROI / avgLowROI)}x more valuable - prioritize them first`
    );
  }

  suggestions.push(
    `💰 Focus on your top 3 tasks to capture ${Math.round((result.highROITasks.slice(0, 3).reduce((sum, t) => sum + t.roi, 0) / result.totalROI) * 100)}% of your weekly value`
  );

  const operationalTasks = result.tasks.filter(t => t.category === "operational");
  if (operationalTasks.length > result.tasks.length * 0.4) {
    suggestions.push(
      `📋 ${Math.round((operationalTasks.length / result.tasks.length) * 100)}% of your time is operational - consider delegating or automating`
    );
  }

  suggestions.push(
    `🎯 Block calendar time for your top ${Math.min(3, result.highROITasks.length)} tasks this week`
  );

  return suggestions;
}
