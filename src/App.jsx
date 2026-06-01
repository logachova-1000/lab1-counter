import { useState } from 'react'
import './App.css'

export default function App() {
  // Состояние счетчика
  const [count, setCount] = useState(0)

  // Функция для определения цвета текста (Усложнение)
  const getCounterColor = () => {
    if (count > 0) return '#2ecc71' // Зеленый
    if (count < 0) return '#e74c3c' // Красный
    return '#333333' // Серый/Черный для 0
  }

  // Обработчик инпута (позволяет вводить только числа и минус в начале)
  const handleInputChange = (val) => {
    if (/^-?\d*$/.test(val)) {
      if (val === '' || val === '-') {
        setCount(0)
      } else {
        setCount(parseInt(val, 10))
      }
    }
  }

  return (
    <div className="card">
      <h1>Лабораторная работа №1</h1>
      <p className="subtitle">Счетчик с кастомизацией</p>

      {/* Экран счетчика, меняющий цвет */}
      <div className="counter" style={{ color: getCounterColor() }}>
        {count}
      </div>

      {/* Кнопки "+" и "-" */}
      <div className="btn-container">
        <button className="btn-minus" onClick={() => setCount(count - 1)}>-</button>
        <button className="btn-plus" onClick={() => setCount(count + 1)}>+</button>
      </div>

      {/* Поле ввода TextInput */}
      <label className="label">Установить начальное значение:</label>
      <input 
        type="text" 
        value={count} 
        onChange={(e) => handleInputChange(e.target.value)} 
        placeholder="0"
      />
    </div>
  )
}