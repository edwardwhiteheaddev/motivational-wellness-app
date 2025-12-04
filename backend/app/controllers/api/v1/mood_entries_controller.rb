class Api::V1::MoodEntriesController < Api::BaseController
  before_action :set_mood_entry, only: [:show, :update, :destroy]

  def index
    @mood_entries = Current.user.mood_entries.recent
    
    # Optional date filtering
    if params[:start_date].present? && params[:end_date].present?
      start_date = Date.parse(params[:start_date])
      end_date = Date.parse(params[:end_date])
      @mood_entries = @mood_entries.in_date_range(start_date, end_date)
    end
    
    render json: @mood_entries.map { |entry| entry_json(entry) }
  end

  def show
    render json: entry_json(@mood_entry)
  end

  def create
    @mood_entry = Current.user.mood_entries.build(mood_entry_params)

    if @mood_entry.save
      render json: entry_json(@mood_entry), status: :created
    else
      render json: { errors: @mood_entry.errors.full_messages }, status: :unprocessable_entity
    end
  end

  def update
    if @mood_entry.update(mood_entry_params)
      render json: entry_json(@mood_entry)
    else
      render json: { errors: @mood_entry.errors.full_messages }, status: :unprocessable_entity
    end
  end

  def destroy
    @mood_entry.destroy
    head :no_content
  end

  def stats
    # Get entries for the specified period (default: last 30 days)
    days = params[:days]&.to_i || 30
    start_date = days.days.ago.to_date
    end_date = Date.today
    
    entries = Current.user.mood_entries.in_date_range(start_date, end_date)
    stats = MoodEntry.calculate_stats(entries)
    
    render json: stats
  end

  private

  def set_mood_entry
    @mood_entry = Current.user.mood_entries.find(params[:id])
  end

  def mood_entry_params
    params.require(:mood_entry).permit(:mood, :energy_level, :sleep_hours, :stress_level, :notes, :entry_date)
  end

  def entry_json(entry)
    {
      id: entry.id,
      mood: entry.mood,
      energy_level: entry.energy_level,
      sleep_hours: entry.sleep_hours,
      stress_level: entry.stress_level,
      notes: entry.notes,
      entry_date: entry.entry_date,
      created_at: entry.created_at,
      updated_at: entry.updated_at
    }
  end
end
