# backend/config/routes.rb
Rails.application.routes.draw do
  
  namespace :api do
    namespace :v1 do
    # 'only' kısmına :create'i ekle
      resources :tasks, only: [:index, :create]
    end
  end

end