import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import * as todosApi from '../../api/todosApi';

// TODO: add async thunks (createAsyncThunk) for loading, adding, and
// toggling todos, calling the functions exported from ../../api/todosApi.

const todosSlice = createSlice({
  name: 'todos',
  initialState: {
    items: [],
    filter: 'all', // 'all' | 'active' | 'completed'
    status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
    error: null,
  },
  reducers: {
    // TODO: add a reducer to change `filter`
  },
  extraReducers: (builder) => {
    // TODO: handle the pending/fulfilled/rejected actions of your thunks
  },
});

// TODO: export the filter action

// TODO: add a selector that returns `items` filtered by the current `filter`

export default todosSlice.reducer;
