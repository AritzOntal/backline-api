import { GuitarStatus } from "./GuitarStatus";
import { Guitar } from "./Guitar";
import { GuitarYear } from "./GuitarYear";

const guitarStatus = GuitarStatus.create("old")
const guitarYear = GuitarYear.create(1900);

const newGuitar = new Guitar(1, guitarYear, guitarStatus)
