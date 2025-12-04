class GratitudeEntry < ApplicationRecord
  belongs_to :user
  has_one_attached :image

  validates :title, presence: true, length: { maximum: 200 }
  validates :content, presence: true
  validates :entry_date, presence: true

  scope :recent, -> { order(entry_date: :desc, created_at: :desc) }
  scope :for_user, ->(user_id) { where(user_id: user_id) }
end
