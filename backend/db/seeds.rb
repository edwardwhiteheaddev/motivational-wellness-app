# This file should contain all the record creation needed to seed the database with its default values.
# The data can then be loaded with the bin/rails db:seed command (or created alongside the database with db:setup).

# IMPORTANT: Do NOT add Administrator data here!
# Administrator accounts should be created manually by user.
# This seeds file is only for application data (products, categories, etc.)

# Create motivational quotes
quotes_data = [
  { content: "Believe you can and you're halfway there.", author: "Theodore Roosevelt", category: "motivation" },
  { content: "The only way to do great work is to love what you do.", author: "Steve Jobs", category: "success" },
  { content: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill", category: "perseverance" },
  { content: "Don't watch the clock; do what it does. Keep going.", author: "Sam Levenson", category: "motivation" },
  { content: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt", category: "dreams" },
  { content: "It does not matter how slowly you go as long as you do not stop.", author: "Confucius", category: "perseverance" },
  { content: "Everything you've ever wanted is on the other side of fear.", author: "George Addair", category: "courage" },
  { content: "Believe in yourself. You are braver than you think, more talented than you know, and capable of more than you imagine.", author: "Roy T. Bennett", category: "self-belief" },
  { content: "The only impossible journey is the one you never begin.", author: "Tony Robbins", category: "motivation" },
  { content: "In the middle of every difficulty lies opportunity.", author: "Albert Einstein", category: "perspective" },
  { content: "What lies behind us and what lies before us are tiny matters compared to what lies within us.", author: "Ralph Waldo Emerson", category: "inner-strength" },
  { content: "You are never too old to set another goal or to dream a new dream.", author: "C.S. Lewis", category: "dreams" },
  { content: "Start where you are. Use what you have. Do what you can.", author: "Arthur Ashe", category: "action" },
  { content: "The best time to plant a tree was 20 years ago. The second best time is now.", author: "Chinese Proverb", category: "action" },
  { content: "Your limitation—it's only your imagination.", author: "Unknown", category: "mindset" },
  { content: "Great things never come from comfort zones.", author: "Unknown", category: "growth" },
  { content: "Dream it. Wish it. Do it.", author: "Unknown", category: "motivation" },
  { content: "Success doesn't just find you. You have to go out and get it.", author: "Unknown", category: "success" },
  { content: "The harder you work for something, the greater you'll feel when you achieve it.", author: "Unknown", category: "achievement" },
  { content: "Dream bigger. Do bigger.", author: "Unknown", category: "ambition" }
]

quotes_data.each do |quote_attrs|
  Quote.find_or_create_by(content: quote_attrs[:content]) do |quote|
    quote.author = quote_attrs[:author]
    quote.category = quote_attrs[:category]
    quote.is_active = true
  end
end

puts "Seed data created successfully!"
puts "- Created #{Quote.count} motivational quotes"
