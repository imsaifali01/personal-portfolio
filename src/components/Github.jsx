"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  GitBranch,
  Users,
  Star,
  BookOpen,
  Code2,
  Loader2,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";
import "./Github.css";

const GITHUB_USERNAME = "imsaifali01";

function Github() {
  const [githubData, setGithubData] = useState(null);
  const [repositories, setRepositories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGithubData = async () => {
      try {
        const [userResponse, repoResponse] =
          await Promise.all([
            fetch(
              `https://api.github.com/users/${GITHUB_USERNAME}`
            ),
            fetch(
              `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`
            ),
          ]);

        if (!userResponse.ok || !repoResponse.ok) {
          throw new Error(
            "GitHub API request failed"
          );
        }

        const userData =
          await userResponse.json();

        const repoData =
          await repoResponse.json();

        setGithubData(userData);
        setRepositories(repoData);
      } catch (error) {
        console.error(
          "GitHub data error:",
          error
        );
      } finally {
        setLoading(false);
      }
    };

    fetchGithubData();
  }, []);

  /* =================================
     CALCULATE REPOSITORY DATA
  ================================= */

  const totalStars = repositories.reduce(
    (total, repo) =>
      total + repo.stargazers_count,
    0
  );

  const languageCount = {};

  repositories.forEach((repo) => {
    if (repo.language) {
      languageCount[repo.language] =
        (languageCount[repo.language] || 0) + 1;
    }
  });

  const topLanguages = Object.entries(
    languageCount
  )
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  return (
    <section
      id="github"
      className="github section"
    >
      <div className="container">

        {/* =================================
            HEADING
        ================================= */}

        <motion.div
          className="github-heading"
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.7,
          }}
        >
          <p className="section-label">
            OPEN SOURCE
          </p>

          <h2 className="section-title">
            My <span>GitHub</span>
          </h2>

          <p className="section-subtitle">
            Explore my repositories, coding projects
            and development activity on GitHub.
          </p>
        </motion.div>

        {/* =================================
            MAIN GITHUB CARD
        ================================= */}

        <motion.div
          className="github-card"
          initial={{
            opacity: 0,
            y: 35,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.7,
          }}
        >

          {/* PROFILE */}

          <div className="github-profile">

            <div className="github-icon">
              <FaGithub size={38} />
            </div>

            <div className="github-profile-info">

              <span>
                GITHUB PROFILE
              </span>

              <h3>
                MD SAIF ALI
              </h3>

              <p>
                Frontend Developer & CSE Student
              </p>

            </div>

          </div>

          {/* SMALL STATS */}

          <div className="github-stats">

            <div className="github-stat">

              <GitBranch size={18} />

              <div>
                <strong>
                  {loading
                    ? "..."
                    : githubData?.public_repos ?? 0}
                </strong>

                <span>
                  Public Repositories
                </span>
              </div>

            </div>

            <div className="github-stat">

              <Users size={18} />

              <div>
                <strong>
                  {loading
                    ? "..."
                    : githubData?.followers ?? 0}
                </strong>

                <span>
                  Followers
                </span>
              </div>

            </div>

          </div>

          {/* BUTTON */}

          <a
            href={`https://github.com/${GITHUB_USERNAME}`}
            target="_blank"
            rel="noopener noreferrer"
            className="github-button"
          >
            <FaGithub size={19} />

            <span>
              Visit GitHub
            </span>

            <ArrowUpRight size={17} />
          </a>

        </motion.div>

        {/* =================================
            GITHUB STATISTICS
        ================================= */}

        <div className="github-statistics">

          {/* PUBLIC REPOSITORIES */}

          <motion.div
            className="github-stat-card"
            initial={{
              opacity: 0,
              y: 25,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.5,
            }}
          >
            <div className="github-stat-card-top">
              <BookOpen size={19} />

              <span>
                REPOSITORIES
              </span>
            </div>

            <strong>
              {loading
                ? "..."
                : githubData?.public_repos ?? 0}
            </strong>

            <p>
              Public projects
            </p>
          </motion.div>

          {/* FOLLOWERS */}

          <motion.div
            className="github-stat-card"
            initial={{
              opacity: 0,
              y: 25,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.5,
              delay: 0.08,
            }}
          >
            <div className="github-stat-card-top">
              <Users size={19} />

              <span>
                FOLLOWERS
              </span>
            </div>

            <strong>
              {loading
                ? "..."
                : githubData?.followers ?? 0}
            </strong>

            <p>
              GitHub followers
            </p>
          </motion.div>

          {/* STARS */}

          <motion.div
            className="github-stat-card"
            initial={{
              opacity: 0,
              y: 25,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.5,
              delay: 0.16,
            }}
          >
            <div className="github-stat-card-top">
              <Star size={19} />

              <span>
                STARS
              </span>
            </div>

            <strong>
              {loading
                ? "..."
                : totalStars}
            </strong>

            <p>
              Repository stars
            </p>
          </motion.div>

          {/* FOLLOWING */}

          <motion.div
            className="github-stat-card"
            initial={{
              opacity: 0,
              y: 25,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.5,
              delay: 0.24,
            }}
          >
            <div className="github-stat-card-top">
              <Code2 size={19} />

              <span>
                FOLLOWING
              </span>
            </div>

            <strong>
              {loading
                ? "..."
                : githubData?.following ?? 0}
            </strong>

            <p>
              Developers followed
            </p>
          </motion.div>

        </div>

        {/* =================================
            TOP LANGUAGES
        ================================= */}

        <motion.div
          className="github-languages-card"
          initial={{
            opacity: 0,
            y: 25,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.6,
          }}
        >

          <div className="languages-header">

            <div>
              <span>
                MOST USED
              </span>

              <h3>
                Programming Languages
              </h3>
            </div>

            <Code2 size={22} />

          </div>

          {loading ? (
            <div className="github-loading">
              <Loader2
                size={20}
                className="github-loader"
              />

              <span>
                Loading GitHub data...
              </span>
            </div>
          ) : topLanguages.length > 0 ? (
            <div className="language-list">

              {topLanguages.map(
                ([language, count]) => (
                  <div
                    className="language-item"
                    key={language}
                  >

                    <div className="language-info">

                      <span>
                        {language}
                      </span>

                      <small>
                        {count}{" "}
                        {count === 1
                          ? "repository"
                          : "repositories"}
                      </small>

                    </div>

                    <div className="language-bar">

                      <div
                        className="language-progress"
                        style={{
                          width: `${
                            (count /
                              topLanguages[0][1]) *
                            100
                          }%`,
                        }}
                      />

                    </div>

                  </div>
                )
              )}

            </div>
          ) : (
            <div className="github-empty">
              No language data available.
            </div>
          )}

        </motion.div>

      </div>
    </section>
  );
}

export default Github;