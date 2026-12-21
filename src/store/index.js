import {configureStore} from '@reduxjs/toolkit';
import movesReducer from './movesSlice.js';

export const store = configureStore({
    reducer: {
        moves: movesReducer,
    },
});
