import { loadData } from "./load.js";
import { readFileSync } from "node:fs";
import * as service from "./series-service.js";
import {
  addEpisodeToFirstSeason,
  getDramas,
  getEpisodeById
} from "./buggy-utils.js";

const data = loadData();
const series = data.series;
const codeRed = series.find(show => show.id === 3);
const haifa = series.find(show => show.id === 1);
const spaceKitchen = series.find(show => show.id === 2);
const desert = series.find(show => show.id === 5);

let passed = 0;
const test = (name, condition) => {
  if (condition) {
    console.log(`✅ ${name}`);
    passed += 1;
  } else {
    console.log(`❌ ${name}`);
  }
};

test("A1 getEpisodeTitle", service.getEpisodeTitle(codeRed, 0, 2) === "Zero Day");
test("A2 getLastSeasonNumber", service.getLastSeasonNumber(codeRed) === 3);
test("A3 getNextSeasonYear", service.getNextSeasonYear(spaceKitchen) === 2027);

test("B1 getById", service.getById(series, 4)?.title === "The Last Library");
test("B2 getSeasonsCount", JSON.stringify(service.getSeasonsCount(series)) === JSON.stringify([
  { title: "Haifa Nights", seasons: 2 },
  { title: "Space Kitchen", seasons: 1 },
  { title: "Code Red", seasons: 3 },
  { title: "The Last Library", seasons: 1 },
  { title: "Desert Signal", seasons: 0 }
]));
test("B3 hasTopEpisode", service.hasTopEpisode(codeRed, 9) === true);
test("B4 getCreatorsFrom", JSON.stringify(service.getCreatorsFrom(series, "Israel")) === JSON.stringify(["Maya Levi", "Noam Shalev"]));
test("B5 sortByStartYear", JSON.stringify(service.sortByStartYear(series).map(show => show.startYear)) === JSON.stringify([2019, 2020, 2021, 2023, 2027]));

const renamed = service.renameSeries(series, 2, "Space Kitchen: Orbit");
test("C1 renameSeries", renamed.find(show => show.id === 2).title === "Space Kitchen: Orbit" && spaceKitchen.title === "Space Kitchen");

const addedSeason = service.addSeason(series, 5, { number: 1, episodes: [] });
test("C2 addSeason", addedSeason.find(show => show.id === 5).seasons.length === 1 && desert.seasons.length === 0);

const addedEpisode = service.addEpisode(series, 2, 1, { id: 303, title: "Comet Cake", rating: 8.1, duration: 26 });
test("C3 addEpisode", addedEpisode.find(show => show.id === 2).seasons[0].episodes.length === 3 && spaceKitchen.seasons[0].episodes.length === 2);

const savedData = JSON.parse(readFileSync("series-updated.json", "utf-8"));
test("C4 save updated data", savedData.platform === data.platform && savedData.series.find(show => show.id === 5).seasons.length === 1);

test("D1 getDramas", JSON.stringify(getDramas(series).map(show => show.title)) === JSON.stringify(["Haifa Nights", "The Last Library"]));
test("D2 getEpisodeById", getEpisodeById(haifa.seasons[0], "102")?.title === "Old Friends");

const copiedShow = addEpisodeToFirstSeason(spaceKitchen, { id: 999, title: "Test Episode" });
test("D3 addEpisodeToFirstSeason", copiedShow.seasons[0].episodes.length === 3 && spaceKitchen.seasons[0].episodes.length === 2);

console.log(`\nPassed: ${passed} / 15`);
if (passed !== 15) process.exitCode = 1;
