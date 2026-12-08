import { useEffect } from "react";
import posts from "@/generated/posts.json";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// "2026-11-26" -> "Nov 26", read as a plain date so no time zone can shift it.
const shortDate = (iso: string) => `${MONTHS[Number(iso.slice(5, 7)) - 1]} ${iso.slice(8, 10)}`;

// Posts arrive newest first, so grouping keeps the years in order too.
const years = posts.reduce<{ year: number; posts: typeof posts }[]>((groups, post) => {
  const year = Number(post.date.slice(0, 4));
  const last = groups[groups.length - 1];
  if (last?.year === year) last.posts.push(post);
  else groups.push({ year, posts: [post] });
  return groups;
}, []);

const Writing = () => {
  // The page renders in the browser, after it would have jumped to #writing,
  // so links from posts and /writing/ scroll here once the list exists.
  useEffect(() => {
    if (window.location.hash === "#writing") document.getElementById("writing")?.scrollIntoView();
  }, []);

  return (
    <section className="writing" id="writing" aria-labelledby="writing-title">
      <h2 id="writing-title">Writing</h2>
      {years.map(({ year, posts }, i) => {
        const gap = i > 0 ? years[i - 1].year - year : 0;
        return (
          <div key={year}>
            {/* A long silence between two years of posts gets a line of its own. */}
            {gap >= 3 && (
              <p className="gap" role="note">
                <span className="gap-trail" aria-hidden="true" />
                <span className="gap-text">I blinked and {gap} years passed.</span>
                <span className="gap-trail" aria-hidden="true" />
              </p>
            )}
            <h3 className="year">{year}</h3>
            <ul className="posts">
              {posts.map((post) => (
                <li key={post.url}>
                  <time dateTime={post.date}>{shortDate(post.date)}</time>
                  <a href={post.url}>{post.title}</a>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </section>
  );
};

export default Writing;
