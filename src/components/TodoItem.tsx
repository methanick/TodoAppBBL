import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import BouncyCheckbox from 'react-native-bouncy-checkbox';

type Props = {
  title: string;
  completed: boolean;
  onDelete: () => void;
  toggleCompleted: () => void;
};

const TodoItem = ({ title, completed, onDelete, toggleCompleted }: Props) => {
  return (
    <View style={styles.todoItem}>
      <View style={styles.todoTextWrap}>
        <BouncyCheckbox
          isChecked={completed}
          size={25}
          fillColor="red"
          unFillColor="white"
          onPress={() => {
            toggleCompleted();
          }}
        />
        <Text style={completed ? styles.completedTodo : styles.todoText}>
          {title}
        </Text>
      </View>

      <TouchableOpacity onPress={onDelete}>
        <Text style={styles.delete}>X</Text>
      </TouchableOpacity>
    </View>
  );
};

export default TodoItem;

const styles = StyleSheet.create({
  todoItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'gray',
  },
  todoText: { fontSize: 18, color: 'black' },
  completedTodo: {
    fontSize: 18,
    color: 'gray',
    textDecorationLine: 'line-through',
  },
  delete: { fontSize: 18, color: 'red' },
  todoTextWrap: {
    flexDirection: 'row',
  },
});
