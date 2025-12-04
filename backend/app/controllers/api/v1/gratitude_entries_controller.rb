class Api::V1::GratitudeEntriesController < Api::BaseController
  before_action :set_gratitude_entry, only: [:show, :update, :destroy]

  def index
    @gratitude_entries = Current.user.gratitude_entries.recent
    render json: @gratitude_entries.map { |entry| entry_json(entry) }
  end

  def show
    render json: entry_json(@gratitude_entry)
  end

  def create
    @gratitude_entry = Current.user.gratitude_entries.build(gratitude_entry_params)

    if @gratitude_entry.save
      render json: entry_json(@gratitude_entry), status: :created
    else
      render json: { errors: @gratitude_entry.errors.full_messages }, status: :unprocessable_entity
    end
  end

  def update
    if @gratitude_entry.update(gratitude_entry_params)
      render json: entry_json(@gratitude_entry)
    else
      render json: { errors: @gratitude_entry.errors.full_messages }, status: :unprocessable_entity
    end
  end

  def destroy
    @gratitude_entry.destroy
    head :no_content
  end

  private

  def set_gratitude_entry
    @gratitude_entry = Current.user.gratitude_entries.find(params[:id])
  end

  def gratitude_entry_params
    params.require(:gratitude_entry).permit(:title, :content, :entry_date, :image)
  end

  def entry_json(entry)
    {
      id: entry.id,
      title: entry.title,
      content: entry.content,
      entry_date: entry.entry_date,
      image_url: entry.image.attached? ? attachment_url(entry.image) : nil,
      created_at: entry.created_at,
      updated_at: entry.updated_at
    }
  end
end
