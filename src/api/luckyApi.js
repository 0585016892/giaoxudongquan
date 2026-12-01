import axiosClient from "./axios";

/**
 * LỘC XUÂN FAITHEDU 2027
 *
 * API wrapper cho:
 * - Người dùng nhận Lộc Xuân
 * - Quản trị chiến dịch
 * - Quản trị giải thưởng
 * - Quản lý kho thẻ
 * - Duyệt chuyển khoản
 * - Thống kê
 *
 * Backend mount:
 * app.use("/api/lucky", luckyRoutes)
 *
 * axiosClient baseURL:
 * ${REACT_APP_API_URL}/api
 */

const unwrap = (response) => response?.data;

const buildParams = (params = {}) =>
  Object.fromEntries(
    Object.entries(params).filter(
      ([, value]) => value !== undefined && value !== null && value !== "",
    ),
  );

const luckyApi = {
  // =====================================================
  // NGƯỜI DÙNG
  // =====================================================

  /**
   * Lấy chiến dịch Lộc Xuân đang diễn ra.
   * GET /lucky/public/campaign
   */
  getPublicCampaign() {
    return axiosClient.get("/lucky/public/campaign").then(unwrap);
  },

  /**
   * Kiểm tra điều kiện nhận lộc của tài khoản.
   * GET /lucky/me/status
   */
  getMyStatus() {
    return axiosClient.get("/lucky/me/status").then(unwrap);
  },

  /**
   * Mở bao lì xì và nhận phần thưởng.
   * POST /lucky/open
   *
   * Không truyền prize_id.
   * Backend tự quyết định phần thưởng.
   */
  claimReward() {
    return axiosClient.post("/lucky/open").then(unwrap);
  },

  /**
   * Gửi thông tin ngân hàng nhận tiền.
   * POST /lucky/transfer
   *
   * data:
   * {
   *   reward_id,
   *   bank_name,
   *   account_number,
   *   account_holder
   * }
   */
  submitTransfer(data) {
    return axiosClient.post("/lucky/transfer", data).then(unwrap);
  },

  /**
   * Lịch sử nhận Lộc Xuân của tài khoản.
   * GET /lucky/me/history
   */
  getMyHistory() {
    return axiosClient.get("/lucky/me/history").then(unwrap);
  },

  // =====================================================
  // QUẢN TRỊ - TỔNG QUAN
  // =====================================================

  /**
   * Thống kê chiến dịch, giải thưởng và chuyển khoản.
   * GET /lucky/admin/statistics
   */
  getOverview() {
    return axiosClient.get("/lucky/admin/statistics").then(unwrap);
  },

  // =====================================================
  // QUẢN TRỊ - CHIẾN DỊCH
  // =====================================================

  /**
   * Danh sách chiến dịch.
   * GET /lucky/admin/campaigns
   */
  getCampaigns(params = {}) {
    return axiosClient
      .get("/lucky/admin/campaigns", {
        params: buildParams(params),
      })
      .then(unwrap);
  },

  getCampaignDetail(id) {
    return axiosClient.get(`/lucky/admin/campaigns/${id}`).then(unwrap);
  },

  updateCampaign(id, data) {
    return axiosClient.put(`/lucky/admin/campaigns/${id}`, data).then(unwrap);
  },

  /**
   * Tạo chiến dịch.
   * POST /lucky/admin/campaigns
   *
   * data:
   * {
   *   church_id,
   *   name,
   *   slug,
   *   description,
   *   start_at,
   *   end_at,
   *   min_account_months,
   *   max_participants
   * }
   */
  createCampaign(data) {
    return axiosClient.post("/lucky/admin/campaigns", data).then(unwrap);
  },

  /**
   * Bật / tắt chiến dịch.
   * PATCH /lucky/admin/campaigns/:id/status
   *
   * data:
   * {
   *   is_active: 1 hoặc 0
   * }
   */
  updateCampaignStatus(id, data) {
    return axiosClient
      .patch(`/lucky/admin/campaigns/${id}/status`, data)
      .then(unwrap);
  },

  // =====================================================
  // QUẢN TRỊ - GIẢI THƯỞNG
  // =====================================================

  getPrizes(params = {}) {
    return axiosClient.get("/lucky/admin/prizes", { params: buildParams(params) }).then(unwrap);
  },

  getPrizeDetail(id) {
    return axiosClient.get(`/lucky/admin/prizes/${id}`).then(unwrap);
  },

  updatePrize(id, data) {
    return axiosClient.put(`/lucky/admin/prizes/${id}`, data).then(unwrap);
  },

  /**
   * Tạo giải thưởng.
   * POST /lucky/admin/prizes
   *
   * data:
   * {
   *   campaign_id,
   *   prize_type: "scratch" | "money" | "bible",
   *   name,
   *   description,
   *   image_url,
   *   value_amount,
   *   probability,
   *   bible_reference,
   *   bible_content,
   *   quantity,
   *   sort_order
   * }
   */
  createPrize(data) {
    return axiosClient.post("/lucky/admin/prizes", data).then(unwrap);
  },

  // =====================================================
  // QUẢN TRỊ - KHO THẺ
  // =====================================================

  getInventory(params = {}) {
    return axiosClient.get("/lucky/admin/inventory", { params: buildParams(params) }).then(unwrap);
  },

  /**
   * Nhập mã thẻ cào.
   * POST /lucky/admin/inventory/import
   *
   * data:
   * {
   *   prize_id,
   *   cards: [
   *     {
   *       serial_number,
   *       card_code
   *     }
   *   ]
   * }
   *
   * Lưu ý: Backend hiện tại sử dụng:
   * - serial_number
   * - card_code
   *
   * Không truyền provider, denomination hoặc card_serial.
   */
  importInventory(data) {
    return axiosClient.post("/lucky/admin/inventory/import", data).then(unwrap);
  },

  // =====================================================
  // QUẢN TRỊ - CHUYỂN KHOẢN
  // =====================================================

  /**
   * Danh sách yêu cầu chuyển khoản.
   * GET /lucky/admin/transfers
   *
   * params:
   * {
   *   status: "pending" | "approved" | "rejected" | "paid"
   * }
   */
  getTransfers(params = {}) {
    return axiosClient
      .get("/lucky/admin/transfers", {
        params: buildParams(params),
      })
      .then(unwrap);
  },

  /**
   * Duyệt / từ chối / xác nhận đã chuyển tiền.
   * PATCH /lucky/admin/transfers/:id/review
   *
   * data:
   * {
   *   status: "approved" | "rejected" | "paid",
   *   admin_note
   * }
   */
  reviewTransfer(id, data) {
    return axiosClient
      .patch(`/lucky/admin/transfers/${id}/review`, data)
      .then(unwrap);
  },

  getHistory(params = {}) {
    return axiosClient.get("/lucky/admin/history", { params: buildParams(params) }).then(unwrap);
  },

};

export default luckyApi;
