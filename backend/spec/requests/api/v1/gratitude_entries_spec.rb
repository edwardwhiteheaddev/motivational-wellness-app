require 'rails_helper'

RSpec.describe "Gratitude entries", type: :request do
  let(:user) { create(:user) }
  before { api_sign_in_as(user) }

  describe "GET /gratitude_entries" do
    it "returns http success" do
      get api_v1_gratitude_entries_path
      expect(response).to have_http_status(:success)
      expect(response.content_type).to match(/json/)
    end
  end

  describe "GET /gratitude_entries/:id" do
    let(:gratitude_entry_record) { create(:gratitude_entry, user: user) }

    it "returns http success" do
      get api_v1_gratitude_entry_path(gratitude_entry_record)
      expect(response).to have_http_status(:success)
      expect(response.content_type).to match(/json/)
    end
  end


end
