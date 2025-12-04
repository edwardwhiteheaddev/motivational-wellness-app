FactoryBot.define do
  factory :mood_entry do
    association :user
    mood { "good" }
    energy_level { 7 }
    sleep_hours { 7.5 }
    stress_level { 4 }
    notes { "Feeling good today" }
    entry_date { Date.today }
  end
end
