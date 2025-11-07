# spec/requests/api/v1/tasks_spec.rb
require 'rails_helper' # <-- Hatanın çözümü bu satır

RSpec.describe "Api::V1::Tasks", type: :request do

  # 1. Test (GET) - Bu zaten YEŞİL'di
  describe "GET /api/v1/tasks" do
    it "returns all tasks" do
      Task.create(title: "Test Görevi", is_completed: false)
      get "/api/v1/tasks"
      
      expect(response).to have_http_status(:ok)
      json_response = JSON.parse(response.body)
      expect(json_response.size).to eq(1)
      expect(json_response[0]['title']).to eq("Test Görevi")
    end
  end

  # 2. Test (POST) - Şimdi test ettiğimiz
  describe "POST /api/v1/tasks" do
    it "creates a new task" do
      task_params = {
        task: {
          title: "Yeni TDD Görevi",
          is_completed: false
        }
      }

      expect {
        post "/api/v1/tasks", params: task_params
      }.to change(Task, :count).by(1)

      expect(response).to have_http_status(:created)
      
      json_response = JSON.parse(response.body)
      expect(json_response['title']).to eq("Yeni TDD Görevi")
    end
  end

end