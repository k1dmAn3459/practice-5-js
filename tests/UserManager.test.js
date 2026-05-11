import { createUserManager } from '../src/UserManager.js';
import { createUserObject } from '../src/User.js';

describe('User Object', () => {
  test('should create valid user', () => {
    const user = createUserObject({ name: 'John Doe', email: 'john@example.com' });
    expect(user.name).toBe('John Doe');
    expect(user.role).toBe('user');
    expect(user.id).toBeDefined();
  });

  test('should fail with invalid email', () => {
    expect(() => createUserObject({ name: 'John', email: 'invalid-email' }))
      .toThrow('Invalid email format');
  });

  test('getInfo and isAdmin methods should work correctly', () => {
    const admin = createUserObject({ name: 'Admin', email: 'admin@test.com', role: 'admin' });
    expect(admin.isAdmin()).toBe(true);
    expect(admin.getInfo()).toBe('Admin (admin@test.com) - Role: admin');
  });

  test('updateProfile should return a new immutable object', () => {
    const user = createUserObject({ name: 'John', email: 'john@test.com' });
    const updated = user.updateProfile({ name: 'Johnny' });
    
    expect(updated.name).toBe('Johnny');
    expect(updated.id).toBe(user.id);
    expect(updated !== user).toBe(true); // Перевірка імутабельності (різні посилання)
  });
});

describe('UserManager', () => {
  let manager;

  beforeEach(() => {
    manager = createUserManager();
  });

  test('should create and store user securely', () => {
    const user = manager.createUser({ name: 'Alice', email: 'alice@test.com' });
    expect(manager.totalUsers).toBe(1);
    expect(manager.getUser(user.id).name).toBe('Alice');
  });

  test('should update user via manager', () => {
    const user = manager.createUser({ name: 'Bob', email: 'bob@test.com' });
    const updatedUser = manager.updateUser(user.id, { role: 'admin' });
    
    expect(updatedUser.role).toBe('admin');
    expect(manager.getUser(user.id).role).toBe('admin');
  });

  test('should delete user', () => {
    const user = manager.createUser({ name: 'Charlie', email: 'char@test.com' });
    const result = manager.deleteUser(user.id);
    
    expect(result).toBe(true);
    expect(manager.getUser(user.id)).toBeNull();
    expect(manager.totalUsers).toBe(0);
  });

  test('should filter users by role', () => {
    manager.createUser({ name: 'User1', email: '1@test.com', role: 'user' });
    manager.createUser({ name: 'User2', email: '2@test.com', role: 'admin' });
    manager.createUser({ name: 'User3', email: '3@test.com', role: 'admin' });

    const admins = manager.getUsersByRole('admin');
    expect(admins.length).toBe(2);
  });
});