class CreateMoodEntries < ActiveRecord::Migration[7.2]
  def change
    create_table :mood_entries do |t|
      t.references :user, null: false, foreign_key: true
      t.string :mood, null: false
      t.integer :energy_level
      t.decimal :sleep_hours, precision: 4, scale: 1
      t.integer :stress_level
      t.text :notes
      t.date :entry_date, null: false

      t.timestamps
    end

    add_index :mood_entries, [:user_id, :entry_date], name: 'index_mood_entries_on_user_and_date'
    add_index :mood_entries, :mood
  end
end
