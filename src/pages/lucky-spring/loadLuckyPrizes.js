import luckyApi from "../../api/luckyApi";
import { readLuckyList } from "./luckyAdminData";

export default async function loadLuckyPrizes() {
  return readLuckyList(await luckyApi.getPrizes(), "prizes");
}
