class MoodEntry < ApplicationRecord
  belongs_to :user

  MOODS = %w[excellent good neutral low very_low].freeze
  
  validates :mood, presence: true, inclusion: { in: MOODS }
  validates :entry_date, presence: true
  validates :energy_level, numericality: { only_integer: true, greater_than_or_equal_to: 1, less_than_or_equal_to: 10 }, allow_nil: true
  validates :stress_level, numericality: { only_integer: true, greater_than_or_equal_to: 1, less_than_or_equal_to: 10 }, allow_nil: true
  validates :sleep_hours, numericality: { greater_than_or_equal_to: 0, less_than_or_equal_to: 24 }, allow_nil: true

  scope :recent, -> { order(entry_date: :desc, created_at: :desc) }
  scope :for_user, ->(user_id) { where(user_id: user_id) }
  scope :in_date_range, ->(start_date, end_date) { where(entry_date: start_date..end_date) }

  def self.calculate_stats(entries)
    return {} if entries.empty?

    {
      total_entries: entries.count,
      mood_distribution: entries.group(:mood).count,
      avg_energy_level: entries.average(:energy_level)&.round(1),
      avg_stress_level: entries.average(:stress_level)&.round(1),
      avg_sleep_hours: entries.average(:sleep_hours)&.round(1)
    }
  end
end
