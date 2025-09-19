// settings.ts
import { Devvit } from "@devvit/public-api";

export enum AppSetting {
    LeaderboardWikiPage = "leaderboardWikiPage",
    LeaderboardSize = "leaderboardSize",
}

Devvit.addSettings([
    {
        type: "string",
        name: AppSetting.LeaderboardWikiPage,
        label: "Leaderboard Wiki Page Name",
        defaultValue: "game-leaderboard",
    },
    {
        type: "number",
        name: AppSetting.LeaderboardSize,
        label: "Number of users to show on the leaderboard",
        defaultValue: 20,
    },
]);