FactoryBot.define do
  factory :gratitude_entry do
    association :user
    title { "Grateful for today" }
    content { "I am grateful for the sunshine and morning coffee" }
    entry_date { Date.today }
  end
end
