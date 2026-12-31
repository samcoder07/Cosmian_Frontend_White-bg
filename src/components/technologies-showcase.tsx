"use client";

import {
  BrainCircuit,
  Cloud,
  Database,
  Globe,
  Network,
  Server,
  Smartphone,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { technologies } from "@/data/site";
import styles from "./technologies.module.css";

const categoryIcons: Record<string, LucideIcon> = {
  "AI & Machine Learning": BrainCircuit,
  "Web Development": Globe,
  "Backend Development": Server,
  "Mobile Development": Smartphone,
  "Databases & Storage": Database,
  "Cloud & DevOps": Cloud,
  "Architecture & Integration": Network,
};

const marqueeRowA = [
  "Python",
  "LangChain",
  "LangGraph",
  "OpenAI APIs",
  "Gemini",
  "TensorFlow",
  "PyTorch",
  "Hugging Face",
  "Vector Databases",
];

const marqueeRowB = [
  "React.js",
  "Next.js",
  "TypeScript",
  "Node.js",
  "NestJS",
  "FastAPI",
  "Flutter",
  "React Native",
  "Spring Boot",
  "ASP.NET Core",
];

const marqueeRowC = [
  "AWS",
  "Microsoft Azure",
  "Google Cloud",
  "Docker",
  "Kubernetes",
  "Terraform",
  "PostgreSQL",
  "MongoDB",
  "Redis",
  "GraphQL",
  "Microservices",
  "GitHub Actions",
];

export function TechnologiesShowcase() {
  return (
    <div className={styles.showcase}>
      {/* Compact pillar overview strip */}
      <div className={styles.pillarStrip} aria-label="Core technology disciplines">
        {technologies.map((tech, i) => {
          const Icon = categoryIcons[tech.title] ?? Network;
          return (
            <div key={tech.title} className={styles.pillarChip}>
              <span className={styles.pillarIcon} aria-hidden="true">
                <Icon size={16} strokeWidth={2} />
              </span>
              <span className={styles.pillarNum}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className={styles.pillarName}>{tech.title}</span>
            </div>
          );
        })}
      </div>

      {/* Triple-row opposing continuous tech marquee */}
      <div className={styles.marqueeWrap} aria-label="Technologies we use">
        <div className={`${styles.marqueeTrack} ${styles.marqueeLeft}`}>
          {[...marqueeRowA, ...marqueeRowA].map((item, idx) => (
            <span key={`a-${idx}`} className={styles.marqueeItem}>
              <i aria-hidden="true" />
              {item}
            </span>
          ))}
        </div>
        <div className={`${styles.marqueeTrack} ${styles.marqueeRight}`}>
          {[...marqueeRowB, ...marqueeRowB].map((item, idx) => (
            <span key={`b-${idx}`} className={`${styles.marqueeItem} ${styles.marqueeItemAlt}`}>
              <i aria-hidden="true" />
              {item}
            </span>
          ))}
        </div>
        <div className={`${styles.marqueeTrack} ${styles.marqueeLeftSlow}`}>
          {[...marqueeRowC, ...marqueeRowC].map((item, idx) => (
            <span key={`c-${idx}`} className={styles.marqueeItem}>
              <i aria-hidden="true" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
