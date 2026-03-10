import { configureStore } from "@reduxjs/toolkit";
import todoReducer from '../reducerSlice/todoSlicer';

export const store = configureStore({
    reducer: {
        todos: todoReducer
    }
})