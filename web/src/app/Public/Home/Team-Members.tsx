function TeamMembers() {
  const teamMembers = [
    {
      name: "John Doe",
      role: "CEO",
      image:
        "https://api.dicebear.com/6.x/initials/svg?seed=JD&backgroundColor=00C000&radius=20",
    },
    {
      name: "Jane Smith",
      role: "CTO",
      image:
        "https://api.dicebear.com/6.x/initials/svg?seed=JS&backgroundColor=00C000&radius=20",
    },
    {
      name: "Mike Johnson",
      role: "Head of HR",
      image:
        "https://api.dicebear.com/6.x/initials/svg?seed=MJ&backgroundColor=00C000&radius=20",
    },
    {
      name: "Emily Brown",
      role: "Lead Designer",
      image:
        "https://api.dicebear.com/6.x/initials/svg?seed=EB&backgroundColor=00C000&radius=20",
    },
  ];
  return (
    <div>
      <section className="mb-16">
        <h2 className="text-3xl font-bold mb-8 text-center text-green-600">
          Nos Fondateurs
        </h2>
        <div className="grid md:grid-cols-4 gap-8">
          {teamMembers.map((member) => (
            <div key={member.name} className="flex flex-col items-center">
              <div className="relative w-48 h-48 mb-4 overflow-hidden rounded-full">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-110 border rounded-full border-gray-400"
                />
              </div>
              <h3 className="text-xl font-semibold mb-1">{member.name}</h3>
              <p className="text-gray-600">{member.role}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
export default TeamMembers;
