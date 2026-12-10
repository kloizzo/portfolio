const skills = {
  Languages: [
    "JavaScript",
    "HTML",
    "CSS",
    "TypeScript (Familiarity)",
    "SCSS / Sass",
  ],
  "Frontend Development": [
    "React",
    "Next.js",
    "React Native",
    "Expo",
    "Tailwind CSS",
    "Material UI",
    "Styled Components",
    "Redux",
  ],
  "Backend & Data": [
    "Node.js",
    "Express.js",
    "Firebase",
    "Firestore",
    "Firebase Authentication",
    "REST APIs",
    "AsyncStorage",
  ],
  "Tools & Platforms": [
    "Git",
    "GitHub",
    "AWS EC2",
    "AWS S3",
    "Netlify",
    "Postman",
    "Google Analytics",
    "Webpack",
    "npm",
    "VS Code",
    "WSL / Linux",
    "Figma",
  ],
  "Content Management": ["WordPress", "Squarespace", "Shopify"],
  "Development Practices": [
    "Responsive Design",
    "Mobile-First Development",
    "Accessibility",
    "Component-Based Architecture",
    "Performance Optimization",
    "Debugging",
  ],
};

export default function Skills() {
  return (
    <section id="skills">
      <h2>Technical Skills</h2>

      {Object.entries(skills).map(([category, items]) => (
        <div key={category}>
          <h3>{category}</h3>

          <ul>
            {items.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
