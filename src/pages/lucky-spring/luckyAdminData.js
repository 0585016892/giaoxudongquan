export function readLuckyResponse(response) {
  if (response?.success === false) throw new Error(response.message);
  return response?.data ?? response;
}

export function readLuckyList(response, ...keys) {
  const data = readLuckyResponse(response);
  if (Array.isArray(data)) return data;

  const rows = ["items", ...keys, "rows", "results", "data"]
    .map((key) => data?.[key])
    .find(Array.isArray);
  if (rows) return rows;
  if (data == null || (response?.success === true && response.data == null)) return [];

  throw new Error("Máy chủ trả về danh sách không đúng định dạng.");
}

export function readLuckyDetail(response, key) {
  const data = readLuckyResponse(response);
  const detail = data?.[key] ?? data?.item ?? data;
  if (!detail || typeof detail !== "object" || Array.isArray(detail) || !("name" in detail)) {
    throw new Error("Máy chủ chưa trả về dữ liệu chi tiết.");
  }
  return detail;
}

export function luckyError(error, fallback) {
  return error.response?.data?.message || error.message || fallback;
}

export function formatLuckyMoney(value) {
  return value == null || value === "" ? "—" : `${Number(value).toLocaleString("vi-VN")} ₫`;
}

export function formatLuckyDate(value) {
  if (!value) return "—";
  const parts = /^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}:\d{2}))?/.exec(value);
  if (!parts) return value;
  const [, year, month, day, time] = parts;
  return `${day}/${month}/${year}${time ? ` ${time}` : ""}`;
}
