import {createSlice} from '@reduxjs/toolkit';
import {CLASSIC_MOVES, withRelations} from '../constants/moves.js';

const initialState = {
    list: withRelations(CLASSIC_MOVES),
};

const movesSlice = createSlice({
    name: 'moves',
    initialState,
    reducers: {
        setMoves: (state, action) => {
            state.list = withRelations(action.payload);
        },
    },
});

export const {setMoves} = movesSlice.actions;

export default movesSlice.reducer;
