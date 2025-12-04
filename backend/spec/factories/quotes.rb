FactoryBot.define do
  factory :quote do

    content { "MyText" }
    author { "MyString" }
    category { "MyString" }
    is_active { true }

  end
end
