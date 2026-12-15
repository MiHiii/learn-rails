class TasksController < ApplicationController
  before_action :set_task, only: [:show, :update, :destroy]
  rescue_from ActiveRecord::RecordNotFound, with: :task_not_found

  def index
    tasks = Task.all

    render json: tasks, status: :ok
  end

  def show
    render json: @task, status: :ok
  end

  def create
    task = Task.new(task_params)

    if task.save
      render json: task, status: :created
    else
      render json: {
        error: "Failed to create task"
      }, status: :unprocessable_entity
    end
  end

  def update
    if @task
      if @task.update(task_params)
        render json: @task, status: :ok
      else
        render json: {
          error: "Failed to update task"
        }, status: :unprocessable_entity
      end
    end
  end

  def destroy
    if @task
      @task.destroy
      render json: { message: "Task deleted successfully"}, status: :ok
    end
  end

  def task_params
    params.require(:task).permit(:title, :description, :completed)
  end

  private

  def set_task
    @task = Task.find(params[:id])
  end

  def task_not_found
    render json: { error: "Task not found" }, status: :not_found
  end
end