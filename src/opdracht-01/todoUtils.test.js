import { isValidTodo, getTodoPriority } from './todoUtils';

describe('Todo Utils', () => {
  
  // VOORBEELD - Deze test is al ingevuld om te laten zien hoe het werkt
  test('VOORBEELD: isValidTodo geeft true voor normale tekst', () => {
    const result = isValidTodo('Boodschappen doen');
    expect(result).toBe(true);
  });

  test('isValidTodo geeft false voor lege string', () => {
    const input = '';
    const result = isValidTodo(input);
    
    expect(result).toBe(false); 
  });

  test('getTodoPriority geeft high voor urgent', () => {
    const input = 'urgent bellen';
    const result = getTodoPriority(input);
    expect(result).toBe('high');
  });

  test('getTodoPriority geeft low voor normale todo', () => {
    const input = 'koffie drinken'
    const result = getTodoPriority(input);
    expect(result).toBe('low');
  });

});
