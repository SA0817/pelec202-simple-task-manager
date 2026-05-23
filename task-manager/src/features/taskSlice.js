import { createSlice } from "@reduxjs/toolkit";

const taskSlice = createSlice({
  name: "tasks",
  initialState: {
    taskList: [],
  },
  reducers: {
    addTask: (state, action) => {
      state.taskList.push({
        id: Date.now(),
        text: action.payload,
        done: false,
      });
    },

    removeTask: (state, action) => {
      state.taskList = state.taskList.filter(
        (task) => task.id !== action.payload
      );
    },

    toggleDone: (state, action) => {
      const task = state.taskList.find(
        (task) => task.id === action.payload
      );
      if (task) {
        task.done = !task.done;
      }
    },
  },
});

export const { addTask, removeTask, toggleDone } = taskSlice.actions;
export default taskSlice.reducer;