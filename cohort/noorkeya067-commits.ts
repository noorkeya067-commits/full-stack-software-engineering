interface CohortMember {
    name: string;
    location: string;
    goals: string[];
    githubUrl?: string;
}

const member: CohortMember = {
    name: "Noorkey",
    location: "Garissa",
    goals: [
        "Become a skilled full-stack software engineer."
    ],
    githubUrl: "https://github.com/noorkeya067-commits"
};

function introduce(member: CohortMember): string {
    return `Hi, I'm ${member.name} from ${member.location}, and my goals include: ${member.goals.join(", ")}`;
}

console.log(introduce(member));
