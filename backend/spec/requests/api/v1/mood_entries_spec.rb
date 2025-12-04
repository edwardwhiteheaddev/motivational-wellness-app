require 'rails_helper'

RSpec.describe "Mood entries", type: :request do
  let(:user) { create(:user) }
  before { api_sign_in_as(user) }

  describe "GET /mood_entries" do
    it "returns http success" do
      get api_v1_mood_entries_path
      expect(response).to have_http_status(:success)
      expect(response.content_type).to match(/json/)
    end
  end

  describe "GET /mood_entries/:id" do
    let(:mood_entry_record) { create(:mood_entry, user: user) }

    it "returns http success" do
      get api_v1_mood_entry_path(mood_entry_record)
      expect(response).to have_http_status(:success)
      expect(response.content_type).to match(/json/)
    end
  end


end
