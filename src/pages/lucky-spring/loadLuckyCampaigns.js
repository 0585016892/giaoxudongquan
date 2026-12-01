import luckyApi from "../../api/luckyApi";
import { readLuckyList } from "./luckyAdminData";

export default async function loadLuckyCampaigns() {
  return readLuckyList(await luckyApi.getCampaigns(), "campaigns");
}
