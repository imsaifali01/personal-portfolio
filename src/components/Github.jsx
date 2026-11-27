import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, BookOpen, Code2, GitFork, Loader2, Users } from "lucide-react";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { FaGithub } from "react-icons/fa";
import "./Github.css";

const GITHUB_USERNAME = "imsaifali01";
const GITHUB_PROFILE_URL = `https://api.github.com/users/${GITHUB_USERNAME}`;
const GITHUB_REPOSITORIES_URL = `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`;
const GITHUB_CONTRIBUTIONS_URL = `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`;
const CACHE_TTL = 10 * 60 * 1000;
const PREFERRED_REPOSITORIES = ["Personal-Portfolio", "Hospital-Management-System", "SANIYA-BIRTHDAY"];

const cardVariants = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 88,
      damping: 18,
      mass: 0.75,
      when: "beforeChildren",
      staggerChildren: 0.06,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
  },
};

function readCache(key) {
  if (typeof window === "undefined") return null;

  try {
    const cached = JSON.parse(window.sessionStorage.getItem(key));
    if (cached && Date.now() - cached.timestamp < CACHE_TTL) return cached.data;
  } catch {
    return null;
  }

  return null;
}

function writeCache(key, data) {
  if (typeof window === "undefined") return;

  try {
    window.sessionStorage.setItem(key, JSON.stringify({ timestamp: Date.now(), data }));
  } catch {
    // Storage can be unavailable in privacy-restricted browsers.
  }
}

async function fetchCachedJson(url, cacheKey) {
  const cached = readCache(cacheKey);
  if (cached) return cached;

  const response = await fetch(url, { headers: { Accept: "application/json" } });
  if (!response.ok) throw new Error(`GitHub request failed with ${response.status}`);

  const data = await response.json();
  writeCache(cacheKey, data);
  return data;
}

function selectRepositories(repositories) {
  const visibleRepositories = repositories.filter((repository) => !repository.fork);
  const preferred = PREFERRED_REPOSITORIES.map((name) => visibleRepositories.find((repository) => repository.name === name)).filter(Boolean);
  const fallback = visibleRepositories.filter((repository) => !preferred.some((selected) => selected.id === repository.id));

  return [...preferred, ...fallback].slice(0, 3);
}

function getContributionGrid(contributions = []) {
  const entries = contributions
    .filter((entry) => entry?.date && Number.isFinite(entry.count))
    .map((entry) => ({ ...entry, date: entry.date.slice(0, 10) }))
    .sort((a, b) => a.date.localeCompare(b.date));

  if (!entries.length) return { weeks: [], monthLabels: [] };

  const contributionMap = new Map(entries.map((entry) => [entry.date, entry]));
  const firstDate = new Date(`${entries[0].date}T00:00:00Z`);
  const lastDate = new Date(`${entries[entries.length - 1].date}T00:00:00Z`);
  const gridStart = new Date(firstDate);
  const gridEnd = new Date(lastDate);
  gridStart.setUTCDate(gridStart.getUTCDate() - gridStart.getUTCDay());
  gridEnd.setUTCDate(gridEnd.getUTCDate() + (6 - gridEnd.getUTCDay()));

  const dayCount = Math.round((gridEnd - gridStart) / 86400000) + 1;
  const weekCount = Math.ceil(dayCount / 7);
  const weeks = Array.from({ length: weekCount }, (_, weekIndex) => (
    Array.from({ length: 7 }, (_, dayIndex) => {
      const date = new Date(gridStart);
      date.setUTCDate(gridStart.getUTCDate() + weekIndex * 7 + dayIndex);
      const dateKey = date.toISOString().slice(0, 10);
      const entry = contributionMap.get(dateKey);

      return {
        date: dateKey,
        count: entry?.count ?? 0,
        level: entry?.level ?? 0,
        available: Boolean(entry),
      };
    })
  ));

  const monthLabels = [];
  let lastMonth = "";
  weeks.forEach((week, weekIndex) => {
    const activeDay = week.find((day) => day.available);
    if (!activeDay) return;

    const month = activeDay.date.slice(0, 7);
    if (month !== lastMonth) {
      monthLabels.push({ weekIndex, label: new Intl.DateTimeFormat("en-US", { month: "short", timeZone: "UTC" }).format(new Date(`${activeDay.date}T00:00:00Z`)) });
      lastMonth = month;
    }
  });

  return { weeks, monthLabels };
}

function formatContributionDate(date) {
  return new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" }).format(new Date(`${date}T00:00:00Z`));
}

function AnimatedNumber({ value }) {
  const prefersReducedMotion = useReducedMotion();
  const count = useMotionValue(0);
  const formattedCount = useTransform(count, (latest) => Math.round(latest).toLocaleString());

  useEffect(() => {
    if (value === null || value === undefined) return undefined;
    if (prefersReducedMotion) {
      count.set(value);
      return undefined;
    }

    const controls = animate(count, value, { duration: 0.85, ease: "easeOut" });
    return () => controls.stop();
  }, [count, prefersReducedMotion, value]);

  if (value === null || value === undefined) return <Loader2 className="github-showcase__loader" size={17} aria-label="Loading" />;
  return <motion.span>{formattedCount}</motion.span>;
}

function useCardMotion() {
  const prefersReducedMotion = useReducedMotion();
  const [canInteract, setCanInteract] = useState(
    () =>
      !prefersReducedMotion &&
      typeof window !== "undefined" &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches,
  );
  const rotateXTarget = useMotionValue(0);
  const rotateYTarget = useMotionValue(0);
  const spotlightX = useMotionValue("50%");
  const spotlightY = useMotionValue("50%");
  const rotateX = useSpring(rotateXTarget, { stiffness: 165, damping: 23, mass: 0.7 });
  const rotateY = useSpring(rotateYTarget, { stiffness: 165, damping: 23, mass: 0.7 });
  const isInteractive = canInteract && !prefersReducedMotion;

  useEffect(() => {
    if (prefersReducedMotion || typeof window === "undefined") return undefined;

    const pointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const updateInteraction = () => setCanInteract(pointerQuery.matches);
    pointerQuery.addEventListener?.("change", updateInteraction);
    return () => pointerQuery.removeEventListener?.("change", updateInteraction);
  }, [prefersReducedMotion]);

  const handlePointerMove = (event) => {
    if (!isInteractive) return;

    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    rotateXTarget.set((0.5 - y) * 3.5);
    rotateYTarget.set((x - 0.5) * 3.5);
    spotlightX.set(`${x * 100}%`);
    spotlightY.set(`${y * 100}%`);
  };

  const resetPointer = () => {
    rotateXTarget.set(0);
    rotateYTarget.set(0);
    spotlightX.set("50%");
    spotlightY.set("50%");
  };

  return {
    style: {
      ...(isInteractive ? { rotateX, rotateY, transformPerspective: 1200 } : {}),
      "--spotlight-x": spotlightX,
      "--spotlight-y": spotlightY,
    },
    handlePointerMove,
    resetPointer,
  };
}

function ContributionGraph({ data, loading, hasError, total }) {
  const prefersReducedMotion = useReducedMotion();
  const { weeks, monthLabels } = useMemo(() => getContributionGrid(data?.contributions), [data]);
  const cellVariants = {
    hidden: { opacity: 0, scale: 0.65 },
    visible: (index) => ({
      opacity: 1,
      scale: 1,
      transition: { duration: 0.2, delay: prefersReducedMotion ? 0 : Math.min(index * 0.0035, 0.75) },
    }),
  };

  return (
    <motion.article className="github-showcase__graph" variants={cardVariants}>
      <div className="github-showcase__card-heading">
        <div>
          <span className="github-showcase__eyebrow">Contribution rhythm</span>
          <h3>A year in commits.</h3>
        </div>
        <span className="github-showcase__range">Last 12 months</span>
      </div>

      {loading ? (
        <div className="github-showcase__graph-state"><Loader2 className="github-showcase__loader" size={20} /><span>Loading contribution activity...</span></div>
      ) : hasError ? (
        <p className="github-showcase__message">Contribution activity is temporarily unavailable. <a href={`https://github.com/${GITHUB_USERNAME}`} target="_blank" rel="noopener noreferrer">View GitHub directly.</a></p>
      ) : !weeks.length ? (
        <p className="github-showcase__message">No public contribution history is available right now.</p>
      ) : (
        <div className="github-showcase__calendar-scroll">
          <div className="github-showcase__calendar">
            <div className="github-showcase__calendar-layout">
              <div className="github-showcase__day-labels" aria-hidden="true">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => <span key={day}>{day}</span>)}
              </div>
              <div className="github-showcase__calendar-main">
                <div className="github-showcase__months" style={{ gridTemplateColumns: `repeat(${weeks.length}, var(--github-cell-size))` }} aria-hidden="true">
                  {monthLabels.map(({ weekIndex, label }) => <span key={`${label}-${weekIndex}`} style={{ gridColumn: weekIndex + 1 }}>{label}</span>)}
                </div>
                <div className="github-showcase__weeks">
                  {weeks.map((week, weekIndex) => (
                    <div className="github-showcase__week" key={`week-${weekIndex}`}>
                      {week.map((cell, dayIndex) => {
                        const cellIndex = weekIndex * 7 + dayIndex;
                        const tooltip = cell.available ? `${cell.count} ${cell.count === 1 ? "contribution" : "contributions"} on ${formatContributionDate(cell.date)}` : "No public data";
                        return (
                          <motion.span
                            className={`github-showcase__cell github-showcase__cell--level-${cell.level}${cell.available ? "" : " github-showcase__cell--empty"}`}
                            key={cell.date}
                            custom={cellIndex}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.2 }}
                            variants={cellVariants}
                            data-tooltip={tooltip}
                            title={tooltip}
                            aria-label={tooltip}
                            tabIndex="0"
                          />
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="github-showcase__graph-footer">
        <span>{total ?? ""} public contributions in this period</span>
        <span className="github-showcase__legend" aria-label="Contribution intensity legend">
          Less
          {[0, 1, 2, 3, 4].map((level) => <i className={`github-showcase__cell github-showcase__cell--level-${level}`} key={level} aria-hidden="true" />)}
          More
        </span>
      </div>
    </motion.article>
  );
}

function StatCard({ icon: Icon, label, value }) {
  return (
    <motion.article className="github-showcase__stat" variants={cardVariants}>
      <Icon size={18} aria-hidden="true" />
      <span>{label}</span>
      <strong><AnimatedNumber value={value} /></strong>
    </motion.article>
  );
}

function RepositoryCard({ repository }) {
  const { style, handlePointerMove, resetPointer } = useCardMotion();

  return (
    <motion.article
      className="github-showcase__repository"
      variants={cardVariants}
      style={style}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
    >
      <div className="github-showcase__repository-top">
        <span className="github-showcase__repository-type">Repository</span>
        <GitFork size={15} aria-hidden="true" />
      </div>
      <h3>{repository.name}</h3>
      <p>{repository.description || "No public description provided."}</p>
      <div className="github-showcase__repository-meta">
        <span><i className="github-showcase__language-dot" />{repository.language || "Mixed"}</span>
        <span>{repository.stargazers_count} {repository.stargazers_count === 1 ? "star" : "stars"}</span>
      </div>
      <a href={repository.html_url} target="_blank" rel="noopener noreferrer">
        View repository <ArrowUpRight size={15} aria-hidden="true" />
      </a>
      {repository.homepage && (
        <a className="github-showcase__live-link" href={repository.homepage} target="_blank" rel="noopener noreferrer">
          Live demo <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      )}
    </motion.article>
  );
}

function Github() {
  const [profile, setProfile] = useState(null);
  const [repositories, setRepositories] = useState([]);
  const [contributionData, setContributionData] = useState(null);
  const [loading, setLoading] = useState({ profile: true, repositories: true, contributions: true });
  const [errors, setErrors] = useState({ profile: false, repositories: false, contributions: false });

  useEffect(() => {
    let active = true;

    const loadGithub = async () => {
      const [profileResult, repositoriesResult, contributionsResult] = await Promise.allSettled([
        fetchCachedJson(GITHUB_PROFILE_URL, "github-profile-imsaifali01"),
        fetchCachedJson(GITHUB_REPOSITORIES_URL, "github-repositories-imsaifali01"),
        fetchCachedJson(GITHUB_CONTRIBUTIONS_URL, "github-contributions-imsaifali01"),
      ]);

      if (!active) return;

      if (profileResult.status === "fulfilled") setProfile(profileResult.value);
      if (repositoriesResult.status === "fulfilled") setRepositories(repositoriesResult.value);
      if (contributionsResult.status === "fulfilled") setContributionData(contributionsResult.value);

      setErrors({
        profile: profileResult.status === "rejected",
        repositories: repositoriesResult.status === "rejected",
        contributions: contributionsResult.status === "rejected",
      });
      setLoading({ profile: false, repositories: false, contributions: false });
    };

    loadGithub();
    return () => { active = false; };
  }, []);

  const selectedRepositories = useMemo(() => selectRepositories(repositories), [repositories]);
  const contributionTotal = contributionData ? contributionData.total?.lastYear ?? Object.values(contributionData.total || {}).reduce((sum, value) => sum + (typeof value === "number" ? value : 0), 0) : null;

  return (
    <section id="github" className="github-showcase section">
      <div className="container">
        <motion.header
          className="github-showcase__header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }}
        >
          <motion.div className="github-showcase__intro" variants={itemVariants}>
            <p className="github-showcase__eyebrow">MY OPEN-SOURCE JOURNEY</p>
            <h2>Code. Commit. Create.</h2>
            <p>Every contribution tells a story of learning, building and improving. Explore my coding activity and open-source journey.</p>
          </motion.div>
          <motion.div className="github-showcase__mark" variants={itemVariants} aria-hidden="true">
            <span>GH</span>
            <small>Public<br />in progress</small>
          </motion.div>
        </motion.header>

        <motion.div
          className="github-showcase__layout"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.08 }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
        >
          <ContributionGraph data={contributionData} loading={loading.contributions} hasError={errors.contributions} total={contributionTotal} />

          <motion.article className="github-showcase__profile" variants={cardVariants}>
            <div className="github-showcase__profile-icon"><FaGithub size={29} aria-hidden="true" /></div>
            <span className="github-showcase__eyebrow">GitHub profile</span>
            <h3>{profile?.login || GITHUB_USERNAME}</h3>
            <p>{profile?.bio || "Open-source work, repositories and experiments."}</p>
            <a href={`https://github.com/${GITHUB_USERNAME}`} target="_blank" rel="noopener noreferrer">
              Explore My GitHub <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </motion.article>

          <div className="github-showcase__stats">
            <StatCard icon={BookOpen} label="Public repositories" value={errors.profile ? null : profile?.public_repos ?? null} />
            <StatCard icon={Code2} label="Contributions" value={errors.contributions ? null : contributionTotal} />
            <StatCard icon={Users} label="Followers" value={errors.profile ? null : profile?.followers ?? null} />
          </div>
        </motion.div>

        <motion.section
          className="github-showcase__repositories"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
          aria-labelledby="github-repositories-title"
        >
          <div className="github-showcase__repositories-heading">
            <div>
              <span className="github-showcase__eyebrow">Selected repositories</span>
              <h3 id="github-repositories-title">Built in public.</h3>
            </div>
            <a href={`https://github.com/${GITHUB_USERNAME}?tab=repositories`} target="_blank" rel="noopener noreferrer">View all repositories <ArrowUpRight size={15} aria-hidden="true" /></a>
          </div>

          {loading.repositories ? (
            <div className="github-showcase__repo-state"><Loader2 className="github-showcase__loader" size={19} /> Loading repositories...</div>
          ) : errors.repositories ? (
            <p className="github-showcase__message">Repository data is temporarily unavailable. <a href={`https://github.com/${GITHUB_USERNAME}?tab=repositories`} target="_blank" rel="noopener noreferrer">View GitHub directly.</a></p>
          ) : selectedRepositories.length ? (
            <div className="github-showcase__repository-grid">
              {selectedRepositories.map((repository) => <RepositoryCard key={repository.id} repository={repository} />)}
            </div>
          ) : (
            <p className="github-showcase__message">No public repositories are available yet.</p>
          )}
        </motion.section>
      </div>
    </section>
  );
}

export default Github;
