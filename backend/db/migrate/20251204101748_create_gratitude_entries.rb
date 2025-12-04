class CreateGratitudeEntries < ActiveRecord::Migration[7.2]
  def change
    create_table :gratitude_entries do |t|
      t.references :user, null: false, foreign_key: true
      t.string :title
      t.text :content
      t.date :entry_date

      t.timestamps
    end

    add_index :gratitude_entries, [:user_id, :entry_date], name: 'index_gratitude_entries_on_user_and_date'
  end
end
