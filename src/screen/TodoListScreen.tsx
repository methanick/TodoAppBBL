import React, { useCallback, useState } from 'react';
import {
  Text,
  TextInput,
  Button,
  FlatList,
  View,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import TodoItem from '../components/TodoItem';

type Todo = {
  id: string;
  title: string;
  completed: boolean;
};

export default function TodoListScreen() {
  const [todos, setTodos] = useState<Todo[]>([
    { id: '1', title: 'Doctor Appointment', completed: false },
    { id: '2', title: 'Meeting at School', completed: false },
    { id: '3', title: 'Learn to sing', completed: false },
  ]);
  const [text, setText] = useState('');

  const addTodo = useCallback(() => {
    setTodos(prev => [
      ...prev,
      { id: Date.now().toString(), title: text, completed: false },
    ]);
    setText('');
  }, [text]);

  const removeTodo = useCallback((id: string) => {
    setTodos(prev => prev.filter(todo => todo.id !== id));
  }, []);

  const toggleCompleted = useCallback((id: string) => {
    setTodos(prev =>
      prev.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Todo List</Text>

      <View style={styles.inputRow}>
        <TextInput value={text} onChangeText={setText} style={styles.input} />
        <Button title="Add" onPress={addTodo} />
      </View>

      <FlatList
        data={todos}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TodoItem
            title={item.title}
            completed={item.completed}
            onDelete={() => removeTodo(item.id)}
            toggleCompleted={() => toggleCompleted(item.id)}
          />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: 'white' },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  inputRow: { flexDirection: 'row', marginBottom: 20 },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: 'gray',
    borderRadius: 8,
    paddingHorizontal: 10,
    marginRight: 10,
  },
  todoItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'gray',
  },
  todoText: { fontSize: 18 },
  delete: { fontSize: 18, color: 'red' },
});
