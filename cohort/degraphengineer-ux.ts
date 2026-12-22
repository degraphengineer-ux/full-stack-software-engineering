// Define the structure for a cohort member
interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string; // Optional property
}

// Create a constant describing yourself
const michael: CohortMember = {
  name: "Michael Myeko",
  location: "Kalobeyei, Kenya",
  goals: [
    "become a full-stack web developer",
    "master TypeScript and the MERN stack",
    "build impactful web applications",
  ],
  githubUrl: "https://github.com/degraphengineer-ux",
};

// Function that returns a one-sentence introduction
function introduce(member: CohortMember): string {
  const formattedGoals = member.goals.join(", ");
  const githubPart = member.githubUrl ? ` (${member.githubUrl})` : "";
  return `Hi, I'm ${member.name} from ${member.location}${githubPart}, and my goals are to ${formattedGoals}.`;
}

// Print the introduction to the console
console.log(introduce(michael));
