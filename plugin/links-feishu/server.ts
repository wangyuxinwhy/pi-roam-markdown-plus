import { reader } from "../links/reader.ts";
import { Titles } from "./titles.ts";
import { request } from "./resource.ts";
export default reader(Titles, "feishu", request);
