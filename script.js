// Проста функція для кнопки у галереї
function showMessage() {
  alert("Вітаємо у Ліцеї №30 м. Житомир!");
}

// Функція для показу розкладу конкретного класу у вигляді таблиці
function showSchedule(className) {
  let output = document.getElementById("schedule-output");

  switch (className) {
    case "8А":
      output.innerHTML = `
        <h3>Розклад для 8-А</h3>
        <table>
          <tr><th>Урок</th><th>Предмет</th></tr>
          <tr><td>1</td><td>Математика</td></tr>
          <tr><td>2</td><td>Українська мова</td></tr>
          <tr><td>3</td><td>Історія</td></tr>
          <tr><td>4</td><td>Англійська мова</td></tr>
          <tr><td>5</td><td>Фізкультура</td></tr>
        </table>
      `;
      break;
    case "8В":
      output.innerHTML = `
        <h3>Розклад для 8-В</h3>
        <table>
          <tr><th>Урок</th><th>Предмет</th></tr>
          <tr><td>1</td><td>Біологія</td></tr>
          <tr><td>2</td><td>Література</td></tr>
          <tr><td>3</td><td>Географія</td></tr>
          <tr><td>4</td><td>Математика</td></tr>
          <tr><td>5</td><td>Інформатика</td></tr>
        </table>
      `;
      break;
    case "9В":
      output.innerHTML = `
        <h3>Розклад для 9-В</h3>
        <table>
          <tr><th>Урок</th><th>Предмет</th></tr>
          <tr><td>1</td><td>Фізика</td></tr>
          <tr><td>2</td><td>Алгебра</td></tr>
          <tr><td>3</td><td>Хімія</td></tr>
          <tr><td>4</td><td>Українська література</td></tr>
          <tr><td>5</td><td>Історія</td></tr>
        </table>
      `;
      break;
    case "10А":
      output.innerHTML = `
        <h3>Розклад для 10-А</h3>
        <table>
          <tr><th>Урок</th><th>Предмет</th></tr>
          <tr><td>1</td><td>Геометрія</td></tr>
          <tr><td>2</td><td>Англійська мова</td></tr>
          <tr><td>3</td><td>Біологія</td></tr>
          <tr><td>4</td><td>Історія України</td></tr>
          <tr><td>5</td><td>Фізкультура</td></tr>
        </table>
      `;
      break;
    case "11А":
      output.innerHTML = `
        <h3>Розклад для 11-А</h3>
        <table>
          <tr><th>Урок</th><th>Предмет</th></tr>
          <tr><td>1</td><td>Алгебра</td></tr>
          <tr><td>2</td><td>Хімія</td></tr>
          <tr><td>3</td><td>Українська мова</td></tr>
          <tr><td>4</td><td>Географія</td></tr>
          <tr><td>5</td><td>Інформатика</td></tr>
        </table>
      `;
      break;
    default:
      output.innerHTML = "<p>Будь ласка, виберіть клас.</p>";
  }
}
