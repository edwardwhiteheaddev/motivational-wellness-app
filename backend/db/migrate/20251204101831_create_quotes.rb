class CreateQuotes < ActiveRecord::Migration[7.2]
  def change
    create_table :quotes do |t|
      t.text :content, null: false
      t.string :author, null: false
      t.string :category
      t.boolean :is_active, default: true

      t.timestamps
    end

    add_index :quotes, :is_active
    add_index :quotes, :category
  end
end
