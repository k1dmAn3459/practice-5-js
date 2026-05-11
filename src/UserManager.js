import { createUserObject } from './User.js';

/**
 * Створює менеджер користувачів.
 * @returns {Object} Об'єкт з методами управління
 */
export const createUserManager = () => {
  // ПРИВАТНЕ СХОВИЩЕ: доступне лише через замикання (closure)
  let users = {};

  return {
    /**
     * Геттер для отримання загальної кількості користувачів.
     * @returns {number}
     */
    get totalUsers() {
      return Object.keys(users).length;
    },

    /**
     * Створення нового користувача.
     * @param {Object} data 
     * @returns {Object} Створений користувач
     */
    createUser(data) {
      const newUser = createUserObject(data);
      // Імутабельне додавання до сховища
      users = { ...users, [newUser.id]: newUser };
      return newUser;
    },

    /**
     * Отримання користувача за ID.
     * @param {string} id 
     * @returns {Object|null}
     */
    getUser(id) {
      return users[id] || null;
    },

    /**
     * Оновлення даних користувача.
     * @param {string} id 
     * @param {Object} data 
     * @returns {Object} Оновлений користувач
     * @throws {Error} Якщо користувача не знайдено
     */
    updateUser(id, data) {
      const user = this.getUser(id);
      if (!user) throw new Error(`User with id ${id} not found`);
      
      const updatedUser = user.updateProfile(data);
      // Оновлюємо сховище
      users = { ...users, [id]: updatedUser };
      return updatedUser;
    },

    /**
     * Видалення користувача за ID.
     * Використання деструктуризації для видалення ключа з об'єкта (імутабельно).
     * @param {string} id 
     * @returns {boolean}
     */
    deleteUser(id) {
      if (!users[id]) return false;
      
      const { [id]: removedUser, ...remainingUsers } = users;
      users = remainingUsers;
      return true;
    },

    /**
     * Отримання масиву всіх користувачів.
     * @returns {Array<Object>}
     */
    getAllUsers() {
      return Object.values(users);
    },

    /**
     * Фільтрація користувачів за роллю.
     * @param {string} role 
     * @returns {Array<Object>}
     */
    getUsersByRole(role) {
      return Object.values(users).filter(user => user.role === role);
    }
  };
};