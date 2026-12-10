class HelloController < ApplicationController
  def index()
    render json: {
      message: "Hello Mihi!"
    }
  end
  def info()

    name = params[:name]

    render json: {
      name: name,
      age: 25,
      job: "Bridge System Engineer",
      skills: ["Java", "Ruby", "React"],
      greating: "Hello #{name}"
    }
  end

  def show()
    id = params[:id]
    render json: {
      message: "ID #{id}"
    }
  end

  def create()
    render json: {
      name: params[:name],
      age: params[:age],
      message: "Tạo user thành công"
    }
  end
end
