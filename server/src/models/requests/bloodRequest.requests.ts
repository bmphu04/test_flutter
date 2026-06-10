export interface CreateBloodRequestBody {
  required_volume: number
  urgency_level: 'critical' | 'high' | 'medium' | 'low'
  additional_info?: string
  created_by?: string // lấy từ token nếu muốn
}
