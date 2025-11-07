# app/controllers/api/v1/tasks_controller.rb
class Api::V1::TasksController < ApplicationController
  def index
    @tasks = Task.all
    render json: @tasks
  end

  # YENİ METOD (POST isteğini karşılar)
  def create
    @task = Task.new(task_params)
    if @task.save
      render json: @task, status: :created
    else
      render json: @task.errors, status: :unprocessable_entity
    end
  end

  private # <-- Bu satırın altına ekle

  # YENİ METOD (Güvenlik için)
  def task_params
    # Sadece 'title' ve 'is_completed' alanlarına izin ver
    params.require(:task).permit(:title, :is_completed)
  end
end