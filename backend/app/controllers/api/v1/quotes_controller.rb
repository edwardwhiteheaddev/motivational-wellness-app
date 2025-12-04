class Api::V1::QuotesController < Api::BaseController
  skip_before_action :authenticate, only: [:index, :random]

  def index
    @quotes = Quote.active
    @quotes = @quotes.by_category(params[:category]) if params[:category].present?
    
    render json: @quotes.map { |quote| quote_json(quote) }
  end

  def random
    @quote = Quote.random_quote(category: params[:category])
    
    if @quote
      render json: quote_json(@quote)
    else
      render json: { message: 'No quotes available' }, status: :not_found
    end
  end

  private

  def quote_json(quote)
    {
      id: quote.id,
      content: quote.content,
      author: quote.author,
      category: quote.category
    }
  end
end
