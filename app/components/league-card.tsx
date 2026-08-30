'use client'

import { Music } from 'react-feather';
import { League } from '../league/league';

export default function LeagueCard({ league }: { league: League }) {


  return (
    <div className="grid grid-cols-4 gap-2">
      <div className="col-1 col-span-1">
        <div className="row-span-2">
          <Music />
        </div>
      </div>
      <div className="col-2 col-span-3">
        <div className="row-span-1">
          <p className="max-w-xs text-2xl leading-7 text-black/60 dark:text-zinc-400">
            {league.name}
          </p>
        </div>
        <div className="row-span-1">
          <p className="max-w-xs text-lg leading-7 text-black/60 dark:text-zinc-400">
            {league.owner}
          </p>
        </div>
      </div>
    </div>
  )
}
