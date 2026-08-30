import { GitHub, Headphones } from 'react-feather';
import { Button } from "@mui/material";
import LeagueCard from './components/league-card';

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">

        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <div className="flex flex-row items-center gap-2">
            <p className="max-w-xs text-lg leading-7 text-black/60 dark:text-zinc-400">
              Create or join a music league and compete with your friends to see who has the best taste in music!
            </p>
          </div>

          <div className="flex flex-row items-center gap-2">
            <img src="https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExdHkxMnhmcHBkN3Z5cnlrZGphajFvZXVxampzenA0MTFsb2MzdmNhOCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/10YpWPBU7GAYwM/giphy.gif"
              alt="Music League Logo"
              className="w-64 h-64" />
          </div>

        </div>

        <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
          <div className="flex flex-row items-center gap-4">
            <Button variant="contained" href="/new-league" size="large">
              Create
            </Button>

            <Button variant="contained" size="large">
              Join
            </Button>
          </div>
        </div>

        <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
          <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            Open Leagues
          </h1>

          <div className="flex flex-col gap-2">
            <LeagueCard league={{ name: "Indie Rock League", owner: "T Swizzle" }} />
            <LeagueCard league={{ name: "Pop Hits League", owner: "J Swizzle" }} />
            <LeagueCard league={{ name: "Hip Hop League", owner: "G Swizzle" }} />
          </div>
        </div>

        <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
          <a
            className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
            href="https://github.com/apuravkhare/music-league"
            target="_blank"
            rel="noopener noreferrer"
          >
            <GitHub />
            <span className="ml-2">Source</span>
          </a>
        </div>
      </main>
    </div>
  );
}
