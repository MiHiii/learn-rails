class Task < ApplicationRecord
  validates :title, presence: true,
                    length: { maximum: 255 }

  validates :description, length: { maximum: 1000 }

  validates :completed, inclusion: { in: [true, false] }
end