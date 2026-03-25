import TeamMemberCard from "./TeamMemberCard";

export default function TeamSection() {
  const teamMembers = [
    {
      id: 1,
      name: "Suleiman Ibrahim",
      role: "Frontend Developer",
      bio: "Loves React and building beautiful UIs.",
      image: "/IMG_20230414_185140.jpg",
      featured: true,
    },
    {
      id: 2,
      name: "Harith Murshid",
      role: "Backend Developer",
      bio: "Loves NodeJS and building beautiful UIs.",
      image: "/anuj-yadav-KJBZdDrqGqs-unsplash.jpg",
      featured: false,
    },
    {
      id: 3,
      name: "Makkah Ismael",
      role: "Full-Stack Developer",
      bio: "Loves JavaScript and building beautiful UIs.",
      image: "/IMG_20220219_174516.jpg",
      featured: true,
    },
  ];

  return (
    <section>
      <h2>Meet Our Team</h2>
      <div className="team-grid">
        {teamMembers.map((member) => (
          <TeamMemberCard
            key={member.id}
            name={member.name}
            role={member.role}
            bio={member.bio}
            image={member.image}
            featured={member.featured}
          />
        ))}
      </div>
    </section>
  );
}
