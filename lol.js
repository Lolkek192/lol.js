const readline = require('readline');

let nextId = 1;
let expenses = [];

const expenseTracker = {
  expenses: expenses,
  addExpense(title, amount, category) {
 
    const expense = { id: nextId++, title, amount, category };
    this.expenses.push(expense);
    return expense;
  },
  printAllExpenses() {
  
  },
  getTotalAmount() {
    return this.expenses.reduce((sum, e) => sum + e.amount, 0);
  },
  getExpensesByCategory(category) {
    return this.expenses.filter(e => e.category.toLowerCase() === category.toLowerCase());
  },
  findExpenseByTitle(substring) {
    return this.expenses.find(e => e.title.toLowerCase().includes(substring.toLowerCase()));
  },
  deleteExpenseById(id) {
    const index = this.expenses.findIndex(e => e.id === id);
    if (index !== -1) {
      this.expenses.splice(index, 1);
      return true;
    }
    return false;
  },
  getCategoryStatistics() {
    const stats = {};
    this.expenses.forEach(e => {
      if (!stats[e.category]) {
        stats[e.category] = { count: 0, total: 0 };
      }
      stats[e.category].count++;
      stats[e.category].total += e.amount;
    });
    return stats;
  }
};

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function showMenu() {
  console.log(`
Меню:
1. Добавить расход
2. Показать все расходы
3. Показать общую сумму
4. Показать расходы по категории
5. Найти расход по названию
6. Удалить расход по ID
7. Статистика по категориям
0. Выход
  `);
  rl.question('Выберите действие: ', handleChoice);
}

function handleChoice(choice) {
  switch (choice.trim()) {
    case '1':
      addExpensePrompt();
      break;
    case '2':
      expenseTracker.printAllExpenses();
      showMenu();
      break;
    case '3':
      console.log(`Общая сумма расходов: ${expenseTracker.getTotalAmount()}`);
      showMenu();
      break;
    case '4':
      getExpensesByCategoryPrompt();
      break;
    case '5':
      findExpenseByTitlePrompt();
      break;
    case '6':
      deleteExpenseByIdPrompt();
      break;
    case '7':
      showCategoryStatistics();
      showMenu();
      break;
    case '0':
      rl.close();
      break;
    default:
      console.log('Неверный выбор. Попробуйте снова.');
      showMenu();
  }
}

function addExpensePrompt() {
  rl.question('Введите название расхода: ', (title) => {
    if (!title.trim()) {
      console.log('Название не может быть пустым.');
      return addExpensePrompt();
    }
    rl.question('Введите сумму: ', (amountStr) => {
      const amount = parseFloat(amountStr);
      if (isNaN(amount) || amount <= 0) {
        console.log('Сумма должна быть положительным числом.');
        return addExpensePrompt();
      }
      rl.question('Введите категорию: ', (category) => {
        if (!category.trim()) {
          console.log('Категория не может быть пустой.');
          return addExpensePrompt();
        }
        const expense = expenseTracker.addExpense(title.trim(), amount, category.trim());
        console.log('Расход добавлен:', expense);
        showMenu();
      });
    });
  });
}

function getExpensesByCategoryPrompt() {
  rl.question('Введите категорию: ', (category) => {
    const expenses = expenseTracker.getExpensesByCategory(category);
    if (expenses.length === 0) {
      console.log('Расходов в этой категории нет.');
    } else {
      console.log(`Расходы в категории "${category}":`);
      expenses.forEach(e => console.log(`- ${e.title}: ${e.amount}`));
      const total = expenses.reduce((sum, e) => sum + e.amount, 0);
      console.log(`Всего потрачено: ${total}`);
    }
    showMenu();
  });
}

function findExpenseByTitlePrompt() {
  rl.question('Введите строку для поиска: ', (search) => {
    const expense = expenseTracker.findExpenseByTitle(search);
    if (expense) {
      console.log('Найден расход:', expense);
    } else {
      console.log('Расход не найден.');
    }
    showMenu();
  });
}

function deleteExpenseByIdPrompt() {
  rl.question('Введите ID расхода для удаления: ', (idStr) => {
    const id = parseInt(idStr);
    if (isNaN(id)) {
      console.log('ID должен быть числом.');
      return deleteExpenseByIdPrompt();
    }
    const deleted = expenseTracker.deleteExpenseById(id);
    if (deleted) {
      console.log('Расход удалён.');
    } else {
      console.log('Расход с таким ID не найден.');
    }
    showMenu();
  });
}

function showCategoryStatistics() {
  const stats = expenseTracker.getCategoryStatistics();
  if (Object.keys(stats).length === 0) {
    console.log('Нет расходов.');
  } else {
    console.log('Статистика по категориям:');
    for (const [cat, { count, total }] of Object.entries(stats)) {
      console.log(`- ${cat}: ${count} расход на сумму ${total}`);
    }
  }
}

console.log('Добро пожаловать в персональный трекер расходов!');
showMenu();