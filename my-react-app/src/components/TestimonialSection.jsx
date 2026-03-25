import TestimonialCard from "./TestimonialCard";

export default function TestimonialSection() {
  const testimonials = [
    {
      id: 1,
      name: "Makkah Ismael",
      role: "CEO, TECHIE",
      text: "This product completely transformed our workflow. Intuitive and powerful!",
      image: "/IMG_20220219_174516.jpg",
      rating: 5,
    },
    {
      id: 2,
      name: "Suleiman Ibrahim",
      role: "Product Manager, TECHIE",
      text: "The best decision we made this year. Excellent support and seamless integration.",
      image: "/IMG_20230414_185140.jpg",
      rating: 4,
    },
    {
      id: 3,
      name: "Harith Murshid",
      role: "Operations Lead, TECHIE",
      text: "Game-changer! My team’s productivity skyrocketed within weeks.",
      image: "/anuj-yadav-KJBZdDrqGqs-unsplash.jpg",
      rating: 3,
    },
  ];

  return (
    <section>
      <h2>Team Testimonials</h2>
      <div className="team-grid">
        {testimonials.map((testimony) => (
          <TestimonialCard
            key={testimony.id}
            name={testimony.name}
            role={testimony.role}
            text={testimony.text}
            image={testimony.image}
            rating={testimony.rating}
          />
        ))}
      </div>
    </section>
  );
}
