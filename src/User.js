/**
 * @typedef {Object} UserData
 * @property {string} name - Ім'я користувача
 * @property {string} email - Електронна пошта
 * @property {string} [role="user"] - Роль користувача (admin, user)
 */

/**
 * Регулярний вираз для валідації email.
 * @type {RegExp}
 */
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Генерує унікальний ідентифікатор.
 * @returns {string} UUID
 */
const generateId = () => {
  return typeof crypto !== 'undefined' && crypto.randomUUID
    ? crypto.randomUUID()
    : Date.now().toString(36) + Math.random().toString(36).substring(2);
};

/**
 * Фабрична функція для створення об'єкта користувача.
 * @param {UserData & { id?: string, createdAt?: string }} data - Дані користувача
 * @returns {Object} Імутабельний об'єкт користувача
 * @throws {Error} Якщо дані невалідні
 */
export const createUserObject = ({
  id = generateId(),
  name,
  email,
  role = 'user',
  createdAt = new Date().toISOString()
}) => {
  // Валідація
  if (!name || name.trim() === '') throw new Error("Name is required");
  if (!EMAIL_REGEX.test(email)) throw new Error("Invalid email format");

  // Створюємо об'єкт. Методи використовують класичне оголошення функції, 
  // щоб `this` посилався на сам об'єкт.
  const user = {
    id,
    name,
    email,
    role,
    createdAt,

    /**
     * Отримати коротку інформацію про користувача.
     * @returns {string}
     */
    getInfo() {
      return `${this.name} (${this.email}) - Role: ${this.role}`;
    },

    /**
     * Оновити профіль (Імутабельна операція).
     * Деструктуризація застосовується для отримання нових даних.
     * @param {Partial<UserData>} newData - Нові дані для оновлення
     * @returns {Object} Новий екземпляр користувача з оновленими даними
     */
    updateProfile(newData) {
      // Повертаємо новий об'єкт, зливаючи старі та нові дані
      return createUserObject({
        ...this,       // поточні властивості
        ...newData,    // нові властивості, які перекриють старі
        id: this.id,   // забороняємо зміну ID
        createdAt: this.createdAt // забороняємо зміну дати створення
      });
    },

    /**
     * Перевірка прав адміністратора.
     * @returns {boolean}
     */
    isAdmin() {
      return this.role === 'admin';
    }
  };

  // Повертаємо заморожений об'єкт для заборони прямого мутування (Immutable)
  return Object.freeze(user);
};