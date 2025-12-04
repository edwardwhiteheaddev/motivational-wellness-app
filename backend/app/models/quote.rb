class Quote < ApplicationRecord
  validates :content, presence: true
  validates :author, presence: true

  scope :active, -> { where(is_active: true) }
  scope :by_category, ->(category) { where(category: category) if category.present? }

  def self.random_quote(category: nil)
    quotes = active.by_category(category)
    quotes.order('RANDOM()').first
  end
end
