'use client'

import TextField from "@mui/material/TextField";
import { useState } from "react";
import NumberField from "../components/number-field";
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from "@mui/material/FormControlLabel";
import { Button } from "@mui/material";

export default function Page() {
  const [leagueName, setLeagueName] = useState('');
  const [leagueTheme, setLeagueTheme] = useState('');
  const [maxParticipants, setMaxParticipants] = useState(2);

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black gap-4">
      <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
        New Music League
      </h1>

      <TextField
        required
        label="League Name"
        placeholder="My music league"
        onChange={(e) => setLeagueName(e.target.value)}
        className="w-1/3"
      />

      <TextField
        required
        label="League Theme"
        placeholder="Artists with less than 1M monthly listeners only"
        maxRows={4}
        multiline
        onChange={(e) => setLeagueTheme(e.target.value)}
        className="w-1/3"
      />

      <NumberField
        required
        label="Maximum Participants"
        min={2}
        max={20}
        defaultValue={2}
        onChange={(e) => setMaxParticipants(Number(e.target.value))}
        size="small"
      />

      <FormControlLabel control={<Checkbox />} label="Public?" />

      <Button variant="contained" onClick={() => {console.log("New league")}} size="large">
        Create a league
      </Button>
    </div>
  )
}
