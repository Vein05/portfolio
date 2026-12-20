import React from 'react';

export const experiences = [
    {
      title: "Research Intern (incoming)",
      company: "Microsoft Research",
      companyLink: "https://www.microsoft.com/en-us/research/",
      period: "Summer 2027",
      achievements: [],
      status: "upcoming"
    },
    {
      title: "Co-Founder & CTO",
      company: "MagnoliaEd LLC",
      companyLink: "https://magnoliaed.ai",
      period: "Apr 2025 – Present",
      achievements: [
        "Founded an AI-powered EdTech platform delivering personalized instructor chatbots and role-based dashboards, adopted by multiple college classrooms.",
        "Led full-stack development for a RAG(Retrieval-augmented generation) agentic model, established CI/CD pipelines with GitHub Actions for rapid deployment and automated testing.",
        "Designed and implemented a Hybrid Monolithic architecture using Docker and Terraform with AWS fargate, enabling independent scaling of chat, analytics, and authentication services, enabling the platform to handle 1,000+ concurrent student sessions.",
        "Secured $27,000 in startup funding from Co-Builders: powered by Microsoft, attracted angel investors through pitch competitions, and built investor relations."
      ],
      status: "active"
    },
    {
      title: "AI & ML Intern",
      company: "Prediction 3D",
      companyLink: "https://prediction3d.com",
      period: "May 2025 – Aug 2025",
      achievements: [
        "Developed predictive models using PyTorch on multimodal construction site data, by processing images and sensor readings, resulting in improved safety and productivity insights for field teams.",
        "Integrated AI solutions into web applications with LangChain and Pinecone, collaborating with a 20-engineer team, enabling seamless deployment of ML features to end-users.",
        "Contributed to the design of a microservice-based data pipeline, separating data ingestion, preprocessing, and model inference for improved maintainability.",
        "Built Python-based data visualization dashboards by transforming processed datasets into actionable charts, reducing decision-making time for stakeholders by 30%."
      ],
      status: "active"
    },
    {
      title: "Undergraduate Research Assistant",
      company: "The University of Southern Mississippi",
      companyLink: "https://www.usm.edu",
      period: "Nov 2024 - Present",
      achievements: [
        "Researched and modeled U.S. plastic waste trends using LSTM networks, cleaning and visualizing large datasets, contributing to two journal paper submissions.",
        "Designed a React Native recycling logistics app integrating Clerk, MongoDB, and Mapbox, enabling real-time waste transportation tracking for plantations.",
        "Proposed a modular backend using microservices for data collection, analytics, and reporting, improving scalability for future research projects."
      ],
      status: "active"
    },
    {
      title: "Tech Intern",
      company: "Best One Network",
      period: "Feb 2024 - May 2024",
      achievements: [
        "Enhanced the payment confirmation API by transitioning from Django monolith to FlaskWSGI microservice, optimizing processing speed by 20% and improving scalability by 30%.",
        "Identified, reported, and solved 5 critical bugs during the testing phase, leading to a 10% reduction in post-deployment issues.",
        "Efficiently integrated and documented the upgraded API into the main codebase using Git and Jira, and contributed to the design of a service-oriented architecture for future integrations."
      ],
      status: "completed"
    }
];

const Experience = () => {
  return (
    <div className="mt-8 mb-2 pb-2">
      <h2 className="text-2xl font-bold mb-6 text-ink-dark">Experience</h2>
      
      <div className="relative">
        <div className="absolute left-[0.6rem] top-1 bottom-0 w-px bg-ink-dark/35"></div>
        
        <div className="flex flex-col gap-5">
          {experiences.map((exp, index) => (
            <div key={index} className="relative flex">
              <div className="relative z-10 flex-shrink-0">
                <div className="ml-[0.35rem] w-2.5 h-2.5 bg-ink-dark hover:scale-125 rotate-45 mt-1.5 transition-transform"></div>
              </div>
              
              <div className="ml-4 flex-grow min-w-0">
                <div className="">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between mb-0">
                    <span className="text-base font-semibold text-ink-blue leading-snug">
                      {exp.title}
                    </span> 
                    <span className="text-xs sm:text-sm italic shrink-0 text-ink-dark/70"> 
                        {exp.period}
                    </span>
                  </div>
                  {exp.companyLink ? (
                    <a
                      href={exp.companyLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-ink-dark/65 italic hover:text-ink-blue transition-colors"
                    >
                      {exp.company}
                    </a>
                  ) : (
                    <span className="text-sm text-ink-dark/65 italic">
                      {exp.company}
                    </span>
                  )}

                </div>
                
                <ul className="mt-2 text-sm ml-5 list-disc list-outside space-y-1.5 leading-relaxed">
                  {exp.achievements.map((achievement, achievementIndex) => (
                    <li key={achievementIndex} className="text-ink-dark/75 marker:text-ink-dark/55">
                      {achievement}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Experience;
